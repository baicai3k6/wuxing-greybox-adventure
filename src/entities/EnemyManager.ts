import * as THREE from 'three';
import {
  ElementType,
  ReactionType,
  StatusEffect,
  StatusType,
  ZoneId,
} from '../types/game';
import { resolveEntityElementalHit } from '../engine/ElementalRules';
import { SurfaceGrid } from '../engine/SurfaceGrid';
import { ConstructEntity, ConstructManager } from '../engine/ConstructManager';
import { EnemyKind, EnemyRig, createEnemyMesh } from '../world/MeshFactory';

export interface EnemyProjectileRequest {
  x: number;
  z: number;
  targetX: number;
  targetZ: number;
  element: ElementType;
  speed: number;
  damage: number;
  radius: number;
}

export interface EnemySurfaceRequest {
  x: number;
  z: number;
  radius: number;
  element: ElementType;
}

export interface EnemyActor {
  id: string;
  kind: EnemyKind;
  nameZh: string;
  zone: ZoneId;
  isBoss: boolean;
  isElite: boolean;
  x: number;
  z: number;
  radius: number;
  hp: number;
  maxHp: number;
  // GDD 7.5 Toughness & Guard Break
  toughness: number;
  maxToughness: number;
  guardBreakTimer: number;
  // GDD 7.5 Hard-CC ICD (5s) & Single-Explosion Dedup
  hardCcIcd: number;
  hitExplosionIds: Set<number>;
  // GDD 7.8 Mechanic Boss states
  overheatActive: boolean;
  overheatTimer: number;
  stormChargeTimer: number; // >0 while charging arena-wide Lightning Storm!
  mechanicCooldown: number;

  speed: number;
  aggroRange: number;
  attackRange: number;
  attackCooldown: number;
  attackTimer: number;
  specialTimer: number;
  phase: 1 | 2 | 3;
  alive: boolean;
  hitFlash: number;
  statuses: Map<StatusType, StatusEffect>;
  rig: EnemyRig;
  statusRing: THREE.Mesh;
  surfaceTickAccum: number;
}

export interface DamageEnemyOutcome {
  dealt: number;
  killed: boolean;
  guardBroken: boolean;
  reaction?: ReactionType;
  reverseQuenchOnBoss?: boolean;
}

export class EnemyManager {
  public readonly group = new THREE.Group();
  public enemies: EnemyActor[] = [];
  public boss: EnemyActor | null = null;

  public spawnWorldEnemies(): void {
    this.clear();

    // Zone 1: Fast Swarm Grunt pack (test basic combo + Mud/Kiln + Wildfire!)
    this.spawn('z1_swarm_1', 'bramble_stalker', 'camp', 7.2, 27.2);
    this.spawn('z1_swarm_2', 'bramble_stalker', 'camp', 5.4, 25.6);
    this.spawn('z1_swarm_3', 'bramble_stalker', 'camp', -6.8, 26.2);

    // Zone 2: Heavy Armored Elite + Ranged Turrets (test Toughness Break & Earth Pillar projectile block!)
    this.spawn('z2_elite_1', 'bronze_golem', 'chasm', -5.5, 3.0);
    this.spawn('z2_turret_1', 'ember_slinger', 'chasm', 7.2, 2.8);
    this.spawn('z2_swarm_1', 'bramble_stalker', 'chasm', 0.5, 2.4);

    // Zone 3: Miasma & Conduit Yard (Elite + Storm Turrets)
    this.spawn('z3_elite_1', 'bronze_golem', 'miasma_yard', -7.8, -13.0);
    this.spawn('z3_turret_1', 'storm_wisp', 'miasma_yard', 8.0, -13.0);
    this.spawn('z3_turret_2', 'ember_slinger', 'miasma_yard', 0.0, -14.5);
    this.spawn('z3_turret_3', 'storm_wisp', 'miasma_yard', 0.0, -19.0);

    // Zone 4: Mechanic Five-Phase Furnace Boss
    this.boss = this.spawn('boss_furnace', 'boss_furnace', 'crucible', 0, -35.0);
  }

  public spawnCombatArenaWave(centerX: number, centerZ: number): void {
    // Respawn a fresh test pack in Zone 4 or around player for rapid combat testing!
    const ts = Date.now();
    this.spawn(`wave_s1_${ts}`, 'bramble_stalker', 'crucible', centerX - 6, centerZ - 4);
    this.spawn(`wave_s2_${ts}`, 'bramble_stalker', 'crucible', centerX + 6, centerZ - 4);
    this.spawn(`wave_t1_${ts}`, 'storm_wisp', 'crucible', centerX + 8, centerZ - 8);
    this.spawn(`wave_e1_${ts}`, 'bronze_golem', 'crucible', centerX - 3, centerZ - 7);
  }

  public clear(): void {
    for (const e of this.enemies) {
      this.group.remove(e.rig.root);
    }
    this.enemies = [];
    this.boss = null;
  }

  private spawn(
    id: string,
    kind: EnemyKind,
    zone: ZoneId,
    x: number,
    z: number
  ): EnemyActor {
    const rig = createEnemyMesh(kind);
    rig.root.position.set(x, 0, z);

    const spec = this.getSpec(kind);
    const statusRing = new THREE.Mesh(
      new THREE.RingGeometry(spec.radius * 0.9, spec.radius * 1.18, 16),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0,
      })
    );
    statusRing.rotation.x = -Math.PI / 2;
    statusRing.position.y = 0.06;
    rig.root.add(statusRing);
    this.group.add(rig.root);

    const actor: EnemyActor = {
      id,
      kind,
      nameZh: spec.nameZh,
      zone,
      isBoss: kind === 'boss_furnace',
      isElite: kind === 'bronze_golem',
      x,
      z,
      radius: spec.radius,
      hp: spec.maxHp,
      maxHp: spec.maxHp,
      toughness: spec.maxToughness,
      maxToughness: spec.maxToughness,
      guardBreakTimer: 0,
      hardCcIcd: 0,
      hitExplosionIds: new Set(),
      overheatActive: false,
      overheatTimer: 0,
      stormChargeTimer: 0,
      mechanicCooldown: 7.5,
      speed: spec.speed,
      aggroRange: spec.aggroRange,
      attackRange: spec.attackRange,
      attackCooldown: spec.attackCooldown,
      attackTimer: 0.9 + Math.random() * 0.5,
      specialTimer: 4.8,
      phase: 1,
      alive: true,
      hitFlash: 0,
      statuses: new Map(),
      rig,
      statusRing,
      surfaceTickAccum: 0,
    };
    this.enemies.push(actor);
    return actor;
  }

  private getSpec(kind: EnemyKind) {
    switch (kind) {
      case 'bramble_stalker':
        return {
          nameZh: '集群快攻 · 棘妖',
          maxHp: 68,
          maxToughness: 0, // Grunts have no toughness bar (GDD 7.5)
          speed: 3.9,
          radius: 0.7,
          aggroRange: 13.5,
          attackRange: 1.7,
          attackCooldown: 1.35,
        };
      case 'ember_slinger':
        return {
          nameZh: '远程炮台 · 熔傀',
          maxHp: 84,
          maxToughness: 0,
          speed: 3.2,
          radius: 0.68,
          aggroRange: 16.0,
          attackRange: 12.5,
          attackCooldown: 1.95,
        };
      case 'bronze_golem':
        return {
          nameZh: '重甲霸体 · 青铜卫',
          maxHp: 195,
          maxToughness: 100, // Elite has Toughness Bar!
          speed: 2.7,
          radius: 0.98,
          aggroRange: 14.5,
          attackRange: 2.2,
          attackCooldown: 1.75,
        };
      case 'storm_wisp':
        return {
          nameZh: '远程炮台 · 雷灵',
          maxHp: 94,
          maxToughness: 0,
          speed: 3.5,
          radius: 0.76,
          aggroRange: 16.5,
          attackRange: 13.0,
          attackCooldown: 2.1,
        };
      case 'boss_furnace':
        return {
          nameZh: '五行熔炉首领 · 机制验证版',
          maxHp: 900,
          maxToughness: 180,
          speed: 3.3,
          radius: 1.65,
          aggroRange: 22.0,
          attackRange: 16.0,
          attackCooldown: 1.8,
        };
    }
  }

  public isSuperArmored(e: EnemyActor): boolean {
    return e.maxToughness > 0 && e.toughness > 0 && e.guardBreakTimer <= 0;
  }

  public applyStatus(enemy: EnemyActor, type: StatusType, duration: number): boolean {
    if (!enemy.alive) return false;
    const isHardCc = type === 'stunned' || type === 'petrified';

    if (isHardCc) {
      // GDD 7.5: Super-armored elites/bosses resist Hard CC until Guard Broken; ICD prevents infinite stun-lock!
      if (this.isSuperArmored(enemy)) return false;
      if (enemy.hardCcIcd > 0) return false;
    }

    const adj =
      enemy.isBoss && isHardCc ? Math.min(3.5, duration) : duration;
    const existing = enemy.statuses.get(type);
    if (existing) existing.remaining = Math.max(existing.remaining, adj);
    else enemy.statuses.set(type, { type, remaining: adj, tickAccum: 0 });
    return true;
  }

  public pushEnemy(
    enemy: EnemyActor,
    dirX: number,
    dirZ: number,
    distance: number,
    grid: SurfaceGrid,
    constructs: ConstructManager
  ): { wallSlammed: boolean; hitConstruct: ConstructEntity | null } {
    // GDD 7.5: Petrified or Super-Armored targets cannot be blown away by wind!
    if (!enemy.alive || enemy.statuses.has('petrified') || this.isSuperArmored(enemy)) {
      return { wallSlammed: false, hitConstruct: null };
    }

    const mult = enemy.isBoss ? 0.35 : 1.0;
    const steps = 7;
    const stepX = (dirX * distance * mult) / steps;
    const stepZ = (dirZ * distance * mult) / steps;
    let wallSlammed = false;
    let hitConstruct: ConstructEntity | null = null;

    for (let i = 0; i < steps; i++) {
      const nx = enemy.x + stepX;
      const nz = enemy.z + stepZ;
      const hardC = constructs.findHardConstructNear(nx, nz, enemy.radius * 0.55);
      if (hardC) {
        wallSlammed = true;
        hitConstruct = hardC;
        break;
      }
      if (!grid.isWalkable(nx, nz, enemy.radius * 0.55) || grid.hasHardObstacleNear(nx, nz, 0.7)) {
        wallSlammed = true;
        break;
      }
      enemy.x = nx;
      enemy.z = nz;
    }

    enemy.rig.root.position.set(enemy.x, 0, enemy.z);
    return { wallSlammed, hitConstruct };
  }

  public damageEnemy(
    enemy: EnemyActor,
    rawDamage: number,
    element?: ElementType,
    toughnessDamage = 0,
    explosionId?: number
  ): DamageEnemyOutcome {
    if (!enemy.alive) return { dealt: 0, killed: false, guardBroken: false };

    // GDD 7.5 Anti-Overlap Dedup: same chain explosion only deals primary burst ONCE per enemy!
    if (explosionId !== undefined) {
      if (enemy.hitExplosionIds.has(explosionId)) {
        return { dealt: 0, killed: false, guardBroken: false };
      }
      enemy.hitExplosionIds.add(explosionId);
      if (enemy.hitExplosionIds.size > 24) {
        const first = enemy.hitExplosionIds.values().next().value;
        if (first !== undefined) enemy.hitExplosionIds.delete(first);
      }
    }

    let mult = 1.0;
    let reaction: ReactionType | undefined;
    let totalToughDmg = toughnessDamage;
    let reverseQuenchOnBoss = false;

    // GDD 7.8 Mechanic Boss: Overheat mode treats Boss as a moving Red-Hot entity!
    if (enemy.isBoss && enemy.overheatActive && element === 'water') {
      mult *= 2.35;
      totalToughDmg += 85;
      reaction = 'quench_explosion';
      reverseQuenchOnBoss = true;
      enemy.overheatActive = false;
      enemy.overheatTimer = 0;
    } else if (element) {
      if (enemy.kind === 'bramble_stalker' && (element === 'fire' || element === 'metal')) {
        mult *= 1.45;
      }
      if (enemy.kind === 'bronze_golem' && element === 'fire') {
        this.applyStatus(enemy, 'scorched', 6.5);
      }
      const res = resolveEntityElementalHit(new Set(enemy.statuses.keys()), element);
      mult *= res.damageMultiplier;
      totalToughDmg += res.bonusToughnessDamage;
      reaction = res.triggeredReaction;
      res.removedStatuses.forEach((s) => enemy.statuses.delete(s));
      res.appliedStatuses.forEach((s) => this.applyStatus(enemy, s.type, s.duration));
    }

    // Armored Elite resists raw non-reaction damage slightly until Guard Broken
    if (this.isSuperArmored(enemy) && !reaction) {
      mult *= 0.72;
    }
    if (enemy.guardBreakTimer > 0) {
      mult *= 1.65; // Guard Break vulnerability window!
    }

    // Apply Toughness shredding
    let guardBroken = false;
    if (enemy.maxToughness > 0 && enemy.guardBreakTimer <= 0 && totalToughDmg > 0) {
      enemy.toughness = Math.max(0, enemy.toughness - totalToughDmg);
      if (enemy.toughness <= 0) {
        enemy.guardBreakTimer = 6.5;
        guardBroken = true;
        enemy.stormChargeTimer = 0; // Interrupts Boss Storm cast!
      }
    }

    const dealt = Math.max(1, Math.round(rawDamage * mult));
    enemy.hp = Math.max(0, enemy.hp - dealt);
    enemy.hitFlash = 0.16;

    if (enemy.hp <= 0) {
      enemy.alive = false;
      enemy.rig.root.visible = false;
      return { dealt, killed: true, guardBroken, reaction, reverseQuenchOnBoss };
    }
    return { dealt, killed: false, guardBroken, reaction, reverseQuenchOnBoss };
  }

  public update(
    dt: number,
    targets: ReadonlyArray<{ id: string; x: number; z: number; isPlayer: boolean }>,
    grid: SurfaceGrid,
    onProjectile: (req: EnemyProjectileRequest) => void,
    onSurfaceAbility: (req: EnemySurfaceRequest) => void,
    onMeleeHitTarget: (targetId: string, damage: number, element?: ElementType) => void,
    onBossPhaseChange: (phase: 1 | 2 | 3) => void,
    onBossMechanicEvent: (ev: 'overheat_start' | 'storm_telegraph' | 'storm_detonate') => void
  ): { killedByDoT: EnemyActor[] } {
    const killedByDoT: EnemyActor[] = [];
    const playerRef = targets.find((t) => t.isPlayer);

    for (const e of this.enemies) {
      if (!e.alive) continue;

      e.rig.orbiters.forEach((orb, idx) => {
        orb.rotation.y += dt * (e.isBoss ? 1.5 + e.phase * 0.45 : 2.2 + idx * 0.4);
      });
      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt);
      if (e.hardCcIcd > 0) e.hardCcIcd = Math.max(0, e.hardCcIcd - dt);

      // Guard Break recovery
      if (e.guardBreakTimer > 0) {
        e.guardBreakTimer -= dt;
        if (e.guardBreakTimer <= 0) {
          e.toughness = e.maxToughness;
        }
      }

      // Boss Overheat glow & Storm Telegraph countdown
      if (e.isBoss) {
        const coreMat = e.rig.core.material as THREE.MeshStandardMaterial;
        if (e.overheatActive) {
          e.overheatTimer -= dt;
          coreMat.color.setHex(0xff2a00);
          coreMat.emissive.setHex(0xff3b00);
          coreMat.emissiveIntensity = 2.0 + Math.sin(performance.now() * 0.02) * 0.5;
          if (e.overheatTimer <= 0) e.overheatActive = false;
        } else if (e.stormChargeTimer > 0) {
          coreMat.color.setHex(0xfef08a);
          coreMat.emissive.setHex(0xfacc15);
          coreMat.emissiveIntensity = 2.2;
          e.stormChargeTimer -= dt;
          if (e.stormChargeTimer <= 0) {
            onBossMechanicEvent('storm_detonate');
          }
        } else {
          coreMat.color.setHex(0xf97316);
          coreMat.emissive.setHex(0xea580c);
          coreMat.emissiveIntensity = 1.1;
        }
      }

      // Status ticks (0.5s GDD fixed Tick)
      for (const [type, eff] of e.statuses.entries()) {
        eff.remaining -= dt;
        eff.tickAccum += dt;
        if (type === 'burning' && eff.tickAccum >= 0.5) {
          eff.tickAccum = 0;
          e.hp = Math.max(0, e.hp - 6);
          if (e.hp <= 0) {
            e.alive = false;
            e.rig.root.visible = false;
            killedByDoT.push(e);
            break;
          }
        }
        if (eff.remaining <= 0) {
          e.statuses.delete(type);
          if (type === 'stunned' || type === 'petrified') {
            e.hardCcIcd = 5.0; // GDD 7.5 5-second Hard-CC ICD!
          }
        }
      }
      if (!e.alive) continue;

      // Status Ring color
      const ringMat = e.statusRing.material as THREE.MeshBasicMaterial;
      if (e.overheatActive) {
        ringMat.color.setHex(0xff2a00);
        ringMat.opacity = 0.95;
      } else if (e.guardBreakTimer > 0) {
        ringMat.color.setHex(0xffffff);
        ringMat.opacity = 0.9;
      } else if (e.statuses.has('petrified')) {
        ringMat.color.setHex(0xd97706);
        ringMat.opacity = 0.92;
      } else if (e.statuses.has('stunned')) {
        ringMat.color.setHex(0xfacc15);
        ringMat.opacity = 0.88;
      } else if (e.statuses.has('scorched') || e.statuses.has('burning')) {
        ringMat.color.setHex(0xff5a1f);
        ringMat.opacity = 0.85;
      } else if (e.statuses.has('entangled')) {
        ringMat.color.setHex(0x4ade80);
        ringMat.opacity = 0.82;
      } else if (e.statuses.has('mudded')) {
        ringMat.color.setHex(0x92400e);
        ringMat.opacity = 0.82;
      } else if (e.statuses.has('wet') || e.statuses.has('conductive')) {
        ringMat.color.setHex(0x38bdf8);
        ringMat.opacity = 0.78;
      } else {
        ringMat.opacity = 0;
      }

      // Surface & Cloud 0.5s Fixed Tick + 3s residual Wet/Mudded tag (GDD 7.5)
      const cell = grid.getCellAtWorld(e.x, e.z);
      e.surfaceTickAccum += dt;
      if (cell && e.surfaceTickAccum >= 0.5) {
        e.surfaceTickAccum = 0;
        if (cell.surface === 'water') {
          e.statuses.delete('burning');
          this.applyStatus(e, 'wet', 3.5);
        } else if (cell.surface === 'vines' || cell.surface === 'overgrown_wood') {
          this.applyStatus(e, 'entangled', 2.5);
        } else if (cell.surface === 'mud') {
          this.applyStatus(e, 'mudded', 3.5);
        } else if (
          cell.surface === 'fire' ||
          cell.surface === 'molten_lava' ||
          cell.cloud === 'heatwave'
        ) {
          const out = this.damageEnemy(e, cell.surface === 'molten_lava' ? 11 : 7, 'fire', 3);
          if (out.killed) {
            killedByDoT.push(e);
            continue;
          }
        } else if (cell.surface === 'electrified_water' || cell.cloud === 'electrified_steam') {
          const out = this.damageEnemy(e, 11, 'lightning', 8);
          this.applyStatus(e, 'stunned', 1.4);
          if (out.killed) {
            killedByDoT.push(e);
            continue;
          }
        }
      }

      if (e.statuses.has('stunned') || e.statuses.has('petrified') || e.guardBreakTimer > 0) {
        e.rig.root.position.set(e.x, 0, e.z);
        continue;
      }

      if (e.isBoss) {
        const ratio = e.hp / e.maxHp;
        const desiredPhase: 1 | 2 | 3 = ratio <= 0.35 ? 3 : ratio <= 0.68 ? 2 : 1;
        if (desiredPhase > e.phase) {
          e.phase = desiredPhase;
          onBossPhaseChange(desiredPhase);
        }
        if (playerRef && playerRef.z > -25.5) continue;

        // Trigger Boss Signature Mechanics periodically (Overheat Red-Hot Mode & Arena Lightning Storm!)
        if (e.stormChargeTimer > 0) continue;
        e.mechanicCooldown -= dt;
        if (e.mechanicCooldown <= 0) {
          e.mechanicCooldown = e.phase === 3 ? 9.0 : 11.5;
          if (!e.overheatActive && Math.random() < 0.55) {
            e.overheatActive = true;
            e.overheatTimer = 8.0;
            onBossMechanicEvent('overheat_start');
          } else {
            e.stormChargeTimer = 3.8;
            onBossMechanicEvent('storm_telegraph');
            continue;
          }
        }
      }

      if (targets.length === 0) continue;
      const target = targets.reduce((best, cur) =>
        Math.hypot(cur.x - e.x, cur.z - e.z) < Math.hypot(best.x - e.x, best.z - e.z) ? cur : best
      );

      const dx = target.x - e.x;
      const dz = target.z - e.z;
      const dist = Math.hypot(dx, dz);

      const tCell = grid.getCellAtWorld(target.x, target.z);
      const inSteam = tCell?.cloud === 'steam' || tCell?.cloud === 'electrified_steam';
      const effectiveAggro = inSteam ? e.aggroRange * 0.55 : e.aggroRange;

      if (dist <= effectiveAggro) {
        e.rig.root.rotation.y = Math.atan2(dx, dz);
        e.attackTimer -= dt;
        e.specialTimer -= dt;

        let moveSpeed = e.speed;
        if (e.statuses.has('mudded')) moveSpeed *= 0.45;
        if (e.statuses.has('entangled')) moveSpeed *= 0.28;

        const desiredDist =
          e.kind === 'ember_slinger' || e.kind === 'storm_wisp'
            ? 9.0
            : e.isBoss
            ? 5.2
            : 1.5;

        if (dist > desiredDist) {
          const sx = (dx / dist) * moveSpeed * dt;
          const sz = (dz / dist) * moveSpeed * dt;
          if (grid.isWalkable(e.x + sx, e.z, e.radius * 0.55)) e.x += sx;
          if (grid.isWalkable(e.x, e.z + sz, e.radius * 0.55)) e.z += sz;
        }

        if (e.attackTimer <= 0 && dist <= e.attackRange) {
          e.attackTimer = e.isBoss
            ? Math.max(1.2, e.attackCooldown - (e.phase - 1) * 0.22)
            : e.attackCooldown;

          if (e.kind === 'bramble_stalker') {
            onMeleeHitTarget(target.id, 11, 'wood');
          } else if (e.kind === 'bronze_golem') {
            onMeleeHitTarget(target.id, 16, 'metal');
          } else if (e.kind === 'ember_slinger') {
            onProjectile({
              x: e.x,
              z: e.z,
              targetX: target.x,
              targetZ: target.z,
              element: 'fire',
              speed: 14.5,
              damage: 13,
              radius: 1.7,
            });
          } else if (e.kind === 'storm_wisp') {
            onProjectile({
              x: e.x,
              z: e.z,
              targetX: target.x,
              targetZ: target.z,
              element: 'lightning',
              speed: 17.0,
              damage: 14,
              radius: 1.8,
            });
          } else if (e.isBoss) {
            const baseAngle = Math.atan2(dz, dx);
            const spread = e.phase === 1 ? 1 : 3;
            const els: ElementType[] =
              e.phase === 1 ? ['fire'] : e.phase === 2 ? ['fire', 'water', 'fire'] : ['fire', 'lightning', 'fire'];
            for (let i = 0; i < spread; i++) {
              const ang = baseAngle + (i - (spread - 1) / 2) * 0.3;
              onProjectile({
                x: e.x,
                z: e.z,
                targetX: e.x + Math.cos(ang) * 16,
                targetZ: e.z + Math.sin(ang) * 16,
                element: els[i % els.length],
                speed: 14.5 + e.phase,
                damage: 14,
                radius: 2.0,
              });
            }
          }
        }

        if (e.isBoss && e.specialTimer <= 0) {
          e.specialTimer = e.phase === 3 ? 4.8 : 5.8;
          onSurfaceAbility({
            x: target.x,
            z: target.z,
            radius: 2.8,
            element: e.phase === 2 ? 'water' : 'fire',
          });
        }
      }

      e.rig.root.position.set(e.x, 0, e.z);
    }

    return { killedByDoT };
  }
}

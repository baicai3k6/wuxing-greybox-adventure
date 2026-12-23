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
  x: number;
  z: number;
  radius: number;
  hp: number;
  maxHp: number;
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
  reaction?: ReactionType;
}

export class EnemyManager {
  public readonly group = new THREE.Group();
  public enemies: EnemyActor[] = [];
  public boss: EnemyActor | null = null;

  public spawnWorldEnemies(): void {
    this.clear();

    // Zone 1: Camp Outskirts (Wood-aligned stalkers weak to Fire/Metal)
    this.spawn('z1_stalker_1', 'bramble_stalker', 'camp', 7.5, 26.8);
    this.spawn('z1_stalker_2', 'bramble_stalker', 'camp', -7.2, 26.0);

    // Zone 2: Chasm North Bank (Bronze Golems + Ember Slingers — prime for Quench & Kiln combos!)
    this.spawn('z2_golem_1', 'bronze_golem', 'chasm', -6.8, 3.2);
    this.spawn('z2_ember_1', 'ember_slinger', 'chasm', 7.2, 3.0);
    this.spawn('z2_stalker_1', 'bramble_stalker', 'chasm', 0.0, 2.5);

    // Zone 3: Miasma & Conduit Yard
    this.spawn('z3_golem_1', 'bronze_golem', 'miasma_yard', -8.0, -13.0);
    this.spawn('z3_wisp_1', 'storm_wisp', 'miasma_yard', 8.0, -13.0);
    this.spawn('z3_ember_1', 'ember_slinger', 'miasma_yard', 0.0, -14.5);
    this.spawn('z3_wisp_2', 'storm_wisp', 'miasma_yard', 0.0, -19.0);

    // Zone 4: Five-Phase Furnace Boss
    this.boss = this.spawn('boss_furnace', 'boss_furnace', 'crucible', 0, -35.5);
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
      new THREE.RingGeometry(spec.radius * 0.9, spec.radius * 1.15, 14),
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
      x,
      z,
      radius: spec.radius,
      hp: spec.maxHp,
      maxHp: spec.maxHp,
      speed: spec.speed,
      aggroRange: spec.aggroRange,
      attackRange: spec.attackRange,
      attackCooldown: spec.attackCooldown,
      attackTimer: 0.9 + Math.random() * 0.5,
      specialTimer: 4.5,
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
          nameZh: '棘木怪',
          maxHp: 72,
          speed: 3.4,
          radius: 0.72,
          aggroRange: 13.0,
          attackRange: 1.7,
          attackCooldown: 1.4,
        };
      case 'ember_slinger':
        return {
          nameZh: '熔烬射手',
          maxHp: 85,
          speed: 3.6,
          radius: 0.68,
          aggroRange: 15.0,
          attackRange: 11.5,
          attackCooldown: 2.1,
        };
      case 'bronze_golem':
        return {
          nameZh: '青铜偶',
          maxHp: 150,
          speed: 2.6,
          radius: 0.96,
          aggroRange: 14.0,
          attackRange: 2.1,
          attackCooldown: 1.8,
        };
      case 'storm_wisp':
        return {
          nameZh: '风雷灵',
          maxHp: 98,
          speed: 3.7,
          radius: 0.76,
          aggroRange: 15.5,
          attackRange: 12.0,
          attackCooldown: 2.3,
        };
      case 'boss_furnace':
        return {
          nameZh: '五行熔炉原型机 · BOSS',
          maxHp: 820,
          speed: 3.3,
          radius: 1.65,
          aggroRange: 20.0,
          attackRange: 15.5,
          attackCooldown: 1.85,
        };
    }
  }

  public applyStatus(enemy: EnemyActor, type: StatusType, duration: number): void {
    if (!enemy.alive) return;
    const adj =
      enemy.isBoss && (type === 'stunned' || type === 'petrified') ? duration * 0.5 : duration;
    const existing = enemy.statuses.get(type);
    if (existing) existing.remaining = Math.max(existing.remaining, adj);
    else enemy.statuses.set(type, { type, remaining: adj, tickAccum: 0 });
  }

  public pushEnemy(
    enemy: EnemyActor,
    dirX: number,
    dirZ: number,
    distance: number,
    grid: SurfaceGrid
  ): { wallSlammed: boolean } {
    if (!enemy.alive) return { wallSlammed: false };
    const mult = enemy.isBoss ? 0.35 : 1.0;
    const steps = 6;
    const stepX = (dirX * distance * mult) / steps;
    const stepZ = (dirZ * distance * mult) / steps;
    let wallSlammed = false;

    for (let i = 0; i < steps; i++) {
      const nx = enemy.x + stepX;
      const nz = enemy.z + stepZ;
      if (!grid.isWalkable(nx, nz, enemy.radius * 0.55) || grid.hasHardObstacleNear(nx, nz, 0.75)) {
        wallSlammed = true;
        break;
      }
      enemy.x = nx;
      enemy.z = nz;
    }
    enemy.rig.root.position.set(enemy.x, 0, enemy.z);
    return { wallSlammed };
  }

  public damageEnemy(
    enemy: EnemyActor,
    rawDamage: number,
    element?: ElementType
  ): DamageEnemyOutcome {
    if (!enemy.alive) return { dealt: 0, killed: false };

    let mult = 1.0;
    let reaction: ReactionType | undefined;

    if (element) {
      if (enemy.kind === 'bramble_stalker' && (element === 'fire' || element === 'metal')) {
        mult *= 1.45;
      }
      if (enemy.kind === 'bronze_golem' && element === 'fire') {
        // Heating the bronze golem primes it with scorched so Water triggers Quench Explosion!
        this.applyStatus(enemy, 'scorched', 6.5);
      }
      const res = resolveEntityElementalHit(new Set(enemy.statuses.keys()), element);
      mult *= res.damageMultiplier;
      reaction = res.triggeredReaction;
      res.removedStatuses.forEach((s) => enemy.statuses.delete(s));
      res.appliedStatuses.forEach((s) => this.applyStatus(enemy, s.type, s.duration));
    }

    const dealt = Math.max(1, Math.round(rawDamage * mult));
    enemy.hp = Math.max(0, enemy.hp - dealt);
    enemy.hitFlash = 0.15;

    if (enemy.hp <= 0) {
      enemy.alive = false;
      enemy.rig.root.visible = false;
      return { dealt, killed: true, reaction };
    }
    return { dealt, killed: false, reaction };
  }

  public update(
    dt: number,
    targets: ReadonlyArray<{ id: string; x: number; z: number; isPlayer: boolean }>,
    grid: SurfaceGrid,
    onProjectile: (req: EnemyProjectileRequest) => void,
    onSurfaceAbility: (req: EnemySurfaceRequest) => void,
    onMeleeHitTarget: (targetId: string, damage: number, element?: ElementType) => void,
    onBossPhaseChange: (phase: 1 | 2 | 3) => void
  ): { killedByDoT: EnemyActor[] } {
    const killedByDoT: EnemyActor[] = [];
    const playerRef = targets.find((t) => t.isPlayer);

    for (const e of this.enemies) {
      if (!e.alive) continue;

      e.rig.orbiters.forEach((orb, idx) => {
        orb.rotation.y += dt * (e.isBoss ? 1.4 + e.phase * 0.45 : 2.2 + idx * 0.4);
      });
      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt);

      // Status ticks
      for (const [type, eff] of e.statuses.entries()) {
        eff.remaining -= dt;
        eff.tickAccum += dt;
        if (type === 'burning' && eff.tickAccum >= 0.7) {
          eff.tickAccum = 0;
          e.hp = Math.max(0, e.hp - 8);
          if (e.hp <= 0) {
            e.alive = false;
            e.rig.root.visible = false;
            killedByDoT.push(e);
            break;
          }
        }
        if (eff.remaining <= 0) e.statuses.delete(type);
      }
      if (!e.alive) continue;

      // Status Ring Color
      const ringMat = e.statusRing.material as THREE.MeshBasicMaterial;
      if (e.statuses.has('petrified')) {
        ringMat.color.setHex(0xd97706);
        ringMat.opacity = 0.92;
      } else if (e.statuses.has('stunned')) {
        ringMat.color.setHex(0xfacc15);
        ringMat.opacity = 0.88;
      } else if (e.statuses.has('scorched') || e.statuses.has('burning')) {
        ringMat.color.setHex(0xff5a1f);
        ringMat.opacity = 0.8;
      } else if (e.statuses.has('entangled')) {
        ringMat.color.setHex(0x4ade80);
        ringMat.opacity = 0.82;
      } else if (e.statuses.has('mudded')) {
        ringMat.color.setHex(0x92400e);
        ringMat.opacity = 0.82;
      } else if (e.statuses.has('wet')) {
        ringMat.color.setHex(0x38bdf8);
        ringMat.opacity = 0.72;
      } else {
        ringMat.opacity = 0;
      }

      // Surface checks
      const cell = grid.getCellAtWorld(e.x, e.z);
      e.surfaceTickAccum += dt;
      if (cell && e.surfaceTickAccum >= 0.45) {
        e.surfaceTickAccum = 0;
        if (cell.surface === 'water') {
          e.statuses.delete('burning');
          this.applyStatus(e, 'wet', 5.0);
        } else if (cell.surface === 'vines' || cell.surface === 'overgrown_wood') {
          this.applyStatus(e, 'entangled', 2.5);
        } else if (cell.surface === 'mud') {
          this.applyStatus(e, 'mudded', 4.5);
        } else if (
          cell.surface === 'fire' ||
          cell.surface === 'molten_lava' ||
          cell.surface === 'red_hot_metal'
        ) {
          const out = this.damageEnemy(e, cell.surface === 'molten_lava' ? 11 : 7, 'fire');
          if (out.killed) {
            killedByDoT.push(e);
            continue;
          }
        } else if (cell.surface === 'electrified_water' || cell.cloud === 'electrified_steam') {
          const out = this.damageEnemy(e, 11, 'lightning');
          this.applyStatus(e, 'stunned', 1.2);
          if (out.killed) {
            killedByDoT.push(e);
            continue;
          }
        }
      }

      if (e.statuses.has('stunned') || e.statuses.has('petrified')) {
        e.rig.root.position.set(e.x, 0, e.z);
        continue;
      }

      if (e.isBoss) {
        const ratio = e.hp / e.maxHp;
        const desiredPhase: 1 | 2 | 3 = ratio <= 0.34 ? 3 : ratio <= 0.67 ? 2 : 1;
        if (desiredPhase > e.phase) {
          e.phase = desiredPhase;
          onBossPhaseChange(desiredPhase);
        }
        if (playerRef && playerRef.z > -25.5) continue;
      }

      // Pick nearest squad member (so Metal Vanguard companion can actually tank aggro!)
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
        if (e.statuses.has('entangled')) moveSpeed *= 0.25;

        const desiredDist =
          e.kind === 'ember_slinger' || e.kind === 'storm_wisp'
            ? 8.5
            : e.isBoss
            ? 5.0
            : 1.5;

        if (dist > desiredDist) {
          const sx = (dx / dist) * moveSpeed * dt;
          const sz = (dz / dist) * moveSpeed * dt;
          if (grid.isWalkable(e.x + sx, e.z, e.radius * 0.55)) e.x += sx;
          if (grid.isWalkable(e.x, e.z + sz, e.radius * 0.55)) e.z += sz;
        }

        if (e.attackTimer <= 0 && dist <= e.attackRange) {
          e.attackTimer = e.isBoss
            ? Math.max(1.15, e.attackCooldown - (e.phase - 1) * 0.25)
            : e.attackCooldown;

          if (e.kind === 'bramble_stalker') {
            onMeleeHitTarget(target.id, 11, 'wood');
          } else if (e.kind === 'bronze_golem') {
            onMeleeHitTarget(target.id, 15, 'metal');
            onSurfaceAbility({ x: e.x, z: e.z, radius: 1.5, element: 'metal' });
          } else if (e.kind === 'ember_slinger') {
            onProjectile({
              x: e.x,
              z: e.z,
              targetX: target.x,
              targetZ: target.z,
              element: 'fire',
              speed: 15,
              damage: 13,
              radius: 1.8,
            });
          } else if (e.kind === 'storm_wisp') {
            onProjectile({
              x: e.x,
              z: e.z,
              targetX: target.x,
              targetZ: target.z,
              element: 'lightning',
              speed: 18,
              damage: 14,
              radius: 1.9,
            });
          } else if (e.isBoss) {
            const baseAngle = Math.atan2(dz, dx);
            const spread = e.phase === 1 ? 1 : 3;
            const els: ElementType[] =
              e.phase === 1 ? ['fire'] : e.phase === 2 ? ['metal', 'fire', 'water'] : ['fire', 'lightning', 'earth'];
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

        // Boss terrain-rewriting Wu Xing slams
        if (e.isBoss && e.specialTimer <= 0) {
          e.specialTimer = e.phase === 3 ? 4.2 : 5.4;
          if (e.phase === 1) {
            onSurfaceAbility({ x: target.x, z: target.z, radius: 2.6, element: 'metal' });
          } else if (e.phase === 2) {
            onSurfaceAbility({ x: target.x, z: target.z, radius: 2.8, element: 'earth' });
          } else {
            onSurfaceAbility({ x: target.x, z: target.z, radius: 3.0, element: 'fire' });
          }
        }
      }

      e.rig.root.position.set(e.x, 0, e.z);
    }

    return { killedByDoT };
  }
}

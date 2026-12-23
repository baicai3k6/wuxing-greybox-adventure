import * as THREE from 'three';
import { ElementType, SquadCommand } from '../types/game';
import { SurfaceGrid } from '../engine/SurfaceGrid';
import { CharacterRig, createGreyboxActorRig } from '../world/MeshFactory';
import { EnemyActor } from './EnemyManager';

export type CompanionRole = 'water_healer' | 'metal_vanguard' | 'wind_lightning_scout';

export interface CompanionCastRequest {
  companionId: string;
  companionName: string;
  x: number;
  z: number;
  targetX: number;
  targetZ: number;
  element: ElementType;
  radius: number;
  damage: number;
  callout?: string;
}

export interface CompanionActor {
  id: string;
  nameZh: string;
  titleZh: string;
  role: CompanionRole;
  primaryElement: ElementType;
  secondaryElement?: ElementType;
  recruited: boolean;
  x: number;
  z: number;
  hp: number;
  maxHp: number;
  downedTimer: number;
  castTimer: number;
  healTimer: number;
  accentCss: string;
  rig: CharacterRig;
  recruitBeacon: THREE.Mesh;
}

export class CompanionManager {
  public readonly group = new THREE.Group();
  public companions: CompanionActor[] = [];
  public command: SquadCommand = 'combo';

  public spawnCompanions(): void {
    this.clear();

    // 1. Water Healer / Quench Combo Partner in Zone 1 near Camp Pond
    this.addCompanion({
      id: 'npc_qinglin',
      nameZh: '青霖',
      titleZh: '水行游医 · 淬爆/治疗',
      role: 'water_healer',
      primaryElement: 'water',
      x: -4.2,
      z: 29.0,
      maxHp: 145,
      bodyColor: 0x0c4a6e,
      accentColor: 0x38bdf8,
      accentCss: '#38bdf8',
    });

    // 2. Metal Vanguard in Zone 2 North Bank (plants metal stakes & cleaves entangled enemies!)
    this.addCompanion({
      id: 'npc_tiezheng',
      nameZh: '铁铮',
      titleZh: '金匠先锋 · 立桩/斩木',
      role: 'metal_vanguard',
      primaryElement: 'metal',
      x: -3.5,
      z: 4.5,
      maxHp: 190,
      bodyColor: 0x713f12,
      accentColor: 0xeab308,
      accentCss: '#eab308',
    });

    // 3. Wind + Lightning Scout in Zone 3 Plaza (triggers Bellows Flares & Lightning Nets!)
    this.addCompanion({
      id: 'npc_lingfeng',
      nameZh: '凌风',
      titleZh: '风雷斥候 · 鼓风/引雷',
      role: 'wind_lightning_scout',
      primaryElement: 'wind',
      secondaryElement: 'lightning',
      x: 5.5,
      z: -6.0,
      maxHp: 150,
      bodyColor: 0x115e59,
      accentColor: 0x5eead4,
      accentCss: '#5eead4',
    });
  }

  public clear(): void {
    for (const c of this.companions) {
      this.group.remove(c.rig.root);
      this.group.remove(c.recruitBeacon);
    }
    this.companions = [];
  }

  private addCompanion(cfg: {
    id: string;
    nameZh: string;
    titleZh: string;
    role: CompanionRole;
    primaryElement: ElementType;
    secondaryElement?: ElementType;
    x: number;
    z: number;
    maxHp: number;
    bodyColor: number;
    accentColor: number;
    accentCss: string;
  }): void {
    const rig = createGreyboxActorRig(cfg.bodyColor, cfg.accentColor, cfg.accentColor, 0.94);
    rig.root.position.set(cfg.x, 0, cfg.z);
    this.group.add(rig.root);

    // Floating green/gold recruitment diamond overhead until recruited
    const recruitBeacon = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.28, 0),
      new THREE.MeshBasicMaterial({ color: cfg.accentColor })
    );
    recruitBeacon.position.set(cfg.x, 2.35, cfg.z);
    this.group.add(recruitBeacon);

    this.companions.push({
      id: cfg.id,
      nameZh: cfg.nameZh,
      titleZh: cfg.titleZh,
      role: cfg.role,
      primaryElement: cfg.primaryElement,
      secondaryElement: cfg.secondaryElement,
      recruited: false,
      x: cfg.x,
      z: cfg.z,
      hp: cfg.maxHp,
      maxHp: cfg.maxHp,
      downedTimer: 0,
      castTimer: 1.0,
      healTimer: 0,
      accentCss: cfg.accentCss,
      rig,
      recruitBeacon,
    });
  }

  public recruit(companion: CompanionActor): boolean {
    if (companion.recruited) return false;
    companion.recruited = true;
    companion.recruitBeacon.visible = false;
    return true;
  }

  public recruitAll(playerX: number, playerZ: number): number {
    let added = 0;
    this.companions.forEach((c, idx) => {
      if (!c.recruited) {
        c.recruited = true;
        c.recruitBeacon.visible = false;
        const angle = (idx - 1) * 1.1;
        c.x = playerX + Math.cos(angle) * 2.4;
        c.z = playerZ + Math.sin(angle) * 2.4;
        c.rig.root.position.set(c.x, 0, c.z);
        added++;
      }
    });
    return added;
  }

  public getRecruited(): CompanionActor[] {
    return this.companions.filter((c) => c.recruited);
  }

  public damageCompanion(c: CompanionActor, amount: number): void {
    if (!c.recruited || c.downedTimer > 0) return;
    c.hp = Math.max(0, c.hp - amount);
    if (c.hp <= 0) {
      c.downedTimer = 10.0;
    }
  }

  public update(
    dt: number,
    playerX: number,
    playerZ: number,
    playerHpRatio: number,
    cursorX: number,
    cursorZ: number,
    enemies: ReadonlyArray<EnemyActor>,
    grid: SurfaceGrid,
    onCast: (req: CompanionCastRequest) => void,
    onHealPlayer: (amount: number, companion: CompanionActor) => void
  ): void {
    const now = performance.now() * 0.003;

    this.companions.forEach((c, idx) => {
      c.rig.orb.rotation.y += dt * 3.0;

      if (!c.recruited) {
        c.recruitBeacon.position.set(c.x, 2.35 + Math.sin(now + idx) * 0.22, c.z);
        c.recruitBeacon.rotation.y += dt * 2.2;
        return;
      }

      if (c.downedTimer > 0) {
        c.downedTimer = Math.max(0, c.downedTimer - dt);
        c.rig.body.rotation.x = Math.PI / 2.2;
        if (c.downedTimer <= 0) {
          c.hp = Math.round(c.maxHp * 0.65);
          c.rig.body.rotation.x = 0;
        }
        return;
      }

      c.castTimer = Math.max(0, c.castTimer - dt);
      c.healTimer = Math.max(0, c.healTimer - dt);

      // Gently catch up if player crossed the chasm or got very far ahead
      const distToPlayer = Math.hypot(playerX - c.x, playerZ - c.z);
      if (distToPlayer > 18) {
        const ang = (idx / 3) * Math.PI * 2;
        const candX = playerX + Math.cos(ang) * 2.2;
        const candZ = playerZ + Math.sin(ang) * 2.2;
        if (grid.isWalkable(candX, candZ, 0.35)) {
          c.x = candX;
          c.z = candZ;
        }
      }

      // Pick active combat target according to SquadCommand
      const aliveEnemies = enemies.filter((e) => e.alive && Math.hypot(e.x - playerX, e.z - playerZ) < 19);
      let target: EnemyActor | null = null;

      if (this.command === 'focus' && aliveEnemies.length > 0) {
        target = aliveEnemies.reduce((best, cur) =>
          Math.hypot(cur.x - cursorX, cur.z - cursorZ) < Math.hypot(best.x - cursorX, best.z - cursorZ)
            ? cur
            : best
        );
      } else if (this.command !== 'follow' && aliveEnemies.length > 0) {
        target = this.pickSynergyTarget(c, aliveEnemies, grid);
      }

      // Movement: vanguard engages closer; ranged companions flank near player
      let desiredX = playerX + Math.cos((idx - 1) * 1.35 + Math.PI) * 2.8;
      let desiredZ = playerZ + Math.sin((idx - 1) * 1.35 + Math.PI) * 2.8;

      if (target && this.command !== 'follow') {
        const dx = target.x - c.x;
        const dz = target.z - c.z;
        const dist = Math.hypot(dx, dz);
        const preferredRange = c.role === 'metal_vanguard' ? 2.4 : 7.5;
        if (dist > preferredRange) {
          desiredX = target.x;
          desiredZ = target.z;
        } else {
          desiredX = c.x;
          desiredZ = c.z;
        }
        c.rig.root.rotation.y = Math.atan2(dx, dz);
      } else {
        const dx = desiredX - c.x;
        const dz = desiredZ - c.z;
        if (Math.hypot(dx, dz) > 0.3) {
          c.rig.root.rotation.y = Math.atan2(dx, dz);
        }
      }

      const mdx = desiredX - c.x;
      const mdz = desiredZ - c.z;
      const mdist = Math.hypot(mdx, mdz);
      if (mdist > 0.6) {
        const spd = 6.2;
        const sx = (mdx / mdist) * spd * dt;
        const sz = (mdz / mdist) * spd * dt;
        if (grid.isWalkable(c.x + sx, c.z, 0.35)) c.x += sx;
        if (grid.isWalkable(c.x, c.z + sz, 0.35)) c.z += sz;
      }

      c.rig.root.position.set(c.x, 0, c.z);

      // === SUPPORT & ELEMENTAL SYNERGY AI ===
      // 1. Water healer heals player when injured
      if (c.role === 'water_healer' && playerHpRatio < 0.72 && c.healTimer <= 0) {
        c.healTimer = 7.0;
        onHealPlayer(24, c);
        return;
      }

      // 2. Wind scout automatically clears nearby miasma clouds for player safety!
      if (c.role === 'wind_lightning_scout' && c.castTimer <= 0) {
        const pCell = grid.getCellAtWorld(playerX, playerZ);
        if (pCell && pCell.cloud === 'miasma') {
          c.castTimer = 2.6;
          onCast({
            companionId: c.id,
            companionName: c.nameZh,
            x: c.x,
            z: c.z,
            targetX: playerX,
            targetZ: playerZ,
            element: 'wind',
            radius: 3.4,
            damage: 6,
            callout: '清风散瘴!',
          });
          return;
        }
      }

      if (!target || c.castTimer > 0) return;

      const tDist = Math.hypot(target.x - c.x, target.z - c.z);
      const tCell = grid.getCellAtWorld(target.x, target.z);

      if (c.role === 'water_healer' && tDist < 13.5) {
        const isQuenchSetup =
          tCell?.surface === 'red_hot_metal' ||
          tCell?.surface === 'molten_lava' ||
          target.statuses.has('scorched') ||
          target.statuses.has('burning');
        c.castTimer = isQuenchSetup ? 2.1 : 2.9;
        onCast({
          companionId: c.id,
          companionName: c.nameZh,
          x: c.x,
          z: c.z,
          targetX: target.x,
          targetZ: target.z,
          element: 'water',
          radius: 2.6,
          damage: 10,
          callout: isQuenchSetup ? '接力淬火爆破!' : '甘霖铺水!',
        });
      } else if (c.role === 'metal_vanguard' && tDist < 7.5) {
        const isTimberSetup =
          target.statuses.has('entangled') ||
          tCell?.surface === 'vines' ||
          tCell?.surface === 'overgrown_wood';
        c.castTimer = 2.3;
        onCast({
          companionId: c.id,
          companionName: c.nameZh,
          x: c.x,
          z: c.z,
          targetX: target.x,
          targetZ: target.z,
          element: 'metal',
          radius: 1.9,
          damage: 22,
          callout: isTimberSetup ? '金克木 · 断木斩!' : '打入青铜金桩!',
        });
      } else if (c.role === 'wind_lightning_scout' && tDist < 14.5) {
        const canConduct =
          tCell?.surface === 'water' ||
          tCell?.surface === 'electrified_water' ||
          tCell?.surface === 'metal_stake' ||
          tCell?.surface === 'red_hot_metal' ||
          tCell?.cloud === 'steam' ||
          target.statuses.has('wet');
        const canBellows =
          tCell?.surface === 'fire' ||
          tCell?.surface === 'molten_lava' ||
          tCell?.surface === 'red_hot_metal' ||
          target.statuses.has('burning');

        const chosen: ElementType = canConduct ? 'lightning' : canBellows ? 'wind' : Math.random() < 0.5 ? 'wind' : 'lightning';
        c.castTimer = 2.5;
        onCast({
          companionId: c.id,
          companionName: c.nameZh,
          x: c.x,
          z: c.z,
          targetX: target.x,
          targetZ: target.z,
          element: chosen,
          radius: chosen === 'wind' ? 3.2 : 2.1,
          damage: chosen === 'lightning' ? 22 : 12,
          callout: canConduct
            ? '引雷爆网!'
            : canBellows
            ? '鼓风助燃!'
            : chosen === 'wind'
            ? '御风击退!'
            : '天雷打击!',
        });
      }
    });
  }

  private pickSynergyTarget(
    c: CompanionActor,
    enemies: EnemyActor[],
    grid: SurfaceGrid
  ): EnemyActor {
    // Prioritize enemies already primed for this companion's combo!
    let best = enemies[0];
    let bestScore = -1;
    for (const e of enemies) {
      const cell = grid.getCellAtWorld(e.x, e.z);
      let score = 20 - Math.hypot(e.x - c.x, e.z - c.z);
      if (c.role === 'water_healer') {
        if (
          cell?.surface === 'red_hot_metal' ||
          cell?.surface === 'molten_lava' ||
          e.statuses.has('scorched')
        ) {
          score += 50;
        }
      } else if (c.role === 'metal_vanguard') {
        if (e.statuses.has('entangled') || cell?.surface === 'vines') score += 45;
      } else if (c.role === 'wind_lightning_scout') {
        if (
          cell?.surface === 'water' ||
          cell?.surface === 'metal_stake' ||
          cell?.surface === 'red_hot_metal' ||
          cell?.surface === 'fire'
        ) {
          score += 45;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        best = e;
      }
    }
    return best;
  }
}

import * as THREE from 'three';
import { ComboAssistPrompt, ElementType, SquadCommand } from '../types/game';
import { SurfaceGrid } from '../engine/SurfaceGrid';
import { ConstructEntity } from '../engine/ConstructManager';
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
  toughnessDamage: number;
  isFinisher: boolean;
  spawnMetalStake?: boolean;
  callout?: string;
}

export interface CompanionActor {
  id: string;
  nameZh: string;
  titleZh: string;
  baziTag: string;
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

/**
 * GDD 7.6 "AI Sets Up, Player Detonates" Squad Manager:
 * - In autonomous combat, companions handle tanking, planting Bronze Metal Stakes,
 *   gentle healing/wetting, and miasma clearing WITHOUT stealing high-value intermediate states.
 * - Whenever a prime intermediate state exists (Red-Hot Stake / Overheated Boss / Entangled foes /
 *   Conductive Network / Burning Firefield), `findAvailableComboAssist()` highlights the exact
 *   companion so the player can press [E] to unleash a high-impact Squad Combo Finisher!
 */
export class CompanionManager {
  public readonly group = new THREE.Group();
  public companions: CompanionActor[] = [];
  public command: SquadCommand = 'combo';

  public spawnCompanions(): void {
    this.clear();

    this.addCompanion({
      id: 'npc_qinglin',
      nameZh: '青霖',
      titleZh: '水行游医 · 治疗/淬爆终结',
      baziTag: '癸水·身弱印旺',
      role: 'water_healer',
      primaryElement: 'water',
      x: -4.2,
      z: 29.0,
      maxHp: 155,
      bodyColor: 0x0c4a6e,
      accentColor: 0x38bdf8,
      accentCss: '#38bdf8',
    });

    this.addCompanion({
      id: 'npc_tiezheng',
      nameZh: '铁铮',
      titleZh: '金匠先锋 · 立金桩/断木处决',
      baziTag: '庚金·身强七杀',
      role: 'metal_vanguard',
      primaryElement: 'metal',
      x: -3.5,
      z: 4.5,
      maxHp: 210,
      bodyColor: 0x713f12,
      accentColor: 0xeab308,
      accentCss: '#eab308',
    });

    this.addCompanion({
      id: 'npc_lingfeng',
      nameZh: '凌风',
      titleZh: '风雷奇才 · 鼓风/引雷爆网',
      baziTag: '乙木驿马·激冲',
      role: 'wind_lightning_scout',
      primaryElement: 'wind',
      secondaryElement: 'lightning',
      x: 5.5,
      z: -6.0,
      maxHp: 160,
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
    baziTag: string;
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
      baziTag: cfg.baziTag,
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
        added++;
      }
      const angle = (idx - 1) * 1.1;
      c.x = playerX + Math.cos(angle) * 2.5;
      c.z = playerZ + Math.sin(angle) * 2.5;
      c.hp = c.maxHp;
      c.downedTimer = 0;
      c.rig.body.rotation.x = 0;
      c.rig.root.position.set(c.x, 0, c.z);
    });
    return added;
  }

  public getRecruited(): CompanionActor[] {
    return this.companions.filter((c) => c.recruited);
  }

  public damageCompanion(c: CompanionActor, amount: number): void {
    if (!c.recruited || c.downedTimer > 0) return;
    c.hp = Math.max(0, c.hp - amount);
    if (c.hp <= 0) c.downedTimer = 9.0;
  }

  /**
   * Scans the 3-layer battlefield to see if a recruited companion is ready to trigger
   * a signature GDD 7.6 One-Button Squad Combo Finisher ([E])!
   */
  public findAvailableComboAssist(
    playerX: number,
    playerZ: number,
    enemies: ReadonlyArray<EnemyActor>,
    constructs: ReadonlyArray<ConstructEntity>,
    grid: SurfaceGrid
  ): ComboAssistPrompt | null {
    const activeSquad = this.companions.filter((c) => c.recruited && c.downedTimer <= 0);
    if (activeSquad.length === 0) return null;

    const nearEnemies = enemies.filter(
      (e) => e.alive && Math.hypot(e.x - playerX, e.z - playerZ) < 18
    );

    // Priority 1: Qinglin (Water) -> Quench Explosion on Red-Hot Metal Stake OR Overheated/Scorched Boss/Enemy!
    const qinglin = activeSquad.find((c) => c.role === 'water_healer');
    if (qinglin) {
      const hotStake = constructs.find(
        (k) =>
          k.type === 'metal_stake' &&
          k.redHotTimer > 0 &&
          Math.hypot(k.x - playerX, k.z - playerZ) < 18
      );
      if (hotStake) {
        return {
          companionId: qinglin.id,
          companionName: qinglin.nameZh,
          accentCss: qinglin.accentCss,
          element: 'water',
          finisherNameZh: '骤冷大潮 · 淬火爆破',
          targetX: hotStake.x,
          targetZ: hotStake.z,
          reasonZh: '检测到赤热金桩',
        };
      }
      const hotEnemy = nearEnemies.find((e) => e.overheatActive || e.statuses.has('scorched'));
      if (hotEnemy) {
        return {
          companionId: qinglin.id,
          companionName: qinglin.nameZh,
          accentCss: qinglin.accentCss,
          element: 'water',
          finisherNameZh: hotEnemy.overheatActive ? '逆向淬爆 · 破韧重创' : '骤冷大潮 · 淬爆',
          targetX: hotEnemy.x,
          targetZ: hotEnemy.z,
          reasonZh: hotEnemy.overheatActive ? '首领高热过载!' : '目标带赤热火印',
        };
      }
    }

    // Priority 2: Lingfeng (Wind/Lightning) -> Electro-Conduction on Wet/Conductive enemy OR Bellows Flare on Fire!
    const lingfeng = activeSquad.find((c) => c.role === 'wind_lightning_scout');
    if (lingfeng) {
      const shockTarget = nearEnemies.find((e) => {
        const cell = grid.getCellAtWorld(e.x, e.z);
        return (
          e.statuses.has('wet') ||
          e.statuses.has('conductive') ||
          cell?.surface === 'water' ||
          cell?.cloud === 'steam' ||
          constructs.some((k) => k.type === 'metal_stake' && Math.hypot(k.x - e.x, k.z - e.z) <= k.effectRadius)
        );
      });
      if (shockTarget) {
        return {
          companionId: lingfeng.id,
          companionName: lingfeng.nameZh,
          accentCss: '#fde047',
          element: 'lightning',
          finisherNameZh: '九霄引雷 · 全网贯通',
          targetX: shockTarget.x,
          targetZ: shockTarget.z,
          reasonZh: '导电网已就绪',
        };
      }
      const fireEnemy = nearEnemies.find((e) => {
        const cell = grid.getCellAtWorld(e.x, e.z);
        return cell?.surface === 'fire' || e.statuses.has('burning');
      });
      if (fireEnemy) {
        return {
          companionId: lingfeng.id,
          companionName: lingfeng.nameZh,
          accentCss: lingfeng.accentCss,
          element: 'wind',
          finisherNameZh: '飓风火龙 · 鼓风炉爆',
          targetX: fireEnemy.x,
          targetZ: fireEnemy.z,
          reasonZh: '火海可鼓风扩散',
        };
      }
    }

    // Priority 3: Tiezheng (Metal) -> Timber Shatter / Petrify Execute on Entangled or Guard-Broken / Petrified enemy!
    const tiezheng = activeSquad.find((c) => c.role === 'metal_vanguard');
    if (tiezheng) {
      const execTarget = nearEnemies.find(
        (e) =>
          e.statuses.has('entangled') ||
          e.statuses.has('petrified') ||
          e.guardBreakTimer > 0
      );
      if (execTarget) {
        return {
          companionId: tiezheng.id,
          companionName: tiezheng.nameZh,
          accentCss: tiezheng.accentCss,
          element: 'metal',
          finisherNameZh: execTarget.statuses.has('entangled')
            ? '断木旋风斩'
            : '破岳金锤 · 处决',
          targetX: execTarget.x,
          targetZ: execTarget.z,
          reasonZh: execTarget.guardBreakTimer > 0 ? '目标破防易伤!' : '藤蔓/石化可处决',
        };
      }
    }

    return null;
  }

  public executeComboFinisher(
    prompt: ComboAssistPrompt,
    onCast: (req: CompanionCastRequest) => void
  ): void {
    const comp = this.companions.find((c) => c.id === prompt.companionId);
    if (!comp || !comp.recruited || comp.downedTimer > 0) return;

    onCast({
      companionId: comp.id,
      companionName: comp.nameZh,
      x: comp.x,
      z: comp.z,
      targetX: prompt.targetX,
      targetZ: prompt.targetZ,
      element: prompt.element,
      radius: prompt.element === 'wind' ? 4.2 : 3.2,
      damage: 42,
      toughnessDamage: 38,
      isFinisher: true,
      callout: `协同·${prompt.finisherNameZh}!`,
    });
  }

  public update(
    dt: number,
    playerX: number,
    playerZ: number,
    playerHpRatio: number,
    cursorX: number,
    cursorZ: number,
    enemies: ReadonlyArray<EnemyActor>,
    constructs: ReadonlyArray<ConstructEntity>,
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
          c.hp = Math.round(c.maxHp * 0.7);
          c.rig.body.rotation.x = 0;
        }
        return;
      }

      c.castTimer = Math.max(0, c.castTimer - dt);
      c.healTimer = Math.max(0, c.healTimer - dt);

      const distToPlayer = Math.hypot(playerX - c.x, playerZ - c.z);
      if (distToPlayer > 17) {
        const ang = (idx / 3) * Math.PI * 2;
        const candX = playerX + Math.cos(ang) * 2.4;
        const candZ = playerZ + Math.sin(ang) * 2.4;
        if (grid.isWalkable(candX, candZ, 0.35)) {
          c.x = candX;
          c.z = candZ;
        }
      }

      const aliveEnemies = enemies.filter(
        (e) => e.alive && Math.hypot(e.x - playerX, e.z - playerZ) < 19
      );
      let target: EnemyActor | null = null;

      if (this.command === 'focus' && aliveEnemies.length > 0) {
        target = aliveEnemies.reduce((best, cur) =>
          Math.hypot(cur.x - cursorX, cur.z - cursorZ) <
          Math.hypot(best.x - cursorX, best.z - cursorZ)
            ? cur
            : best
        );
      } else if (this.command !== 'follow' && aliveEnemies.length > 0) {
        target = aliveEnemies.reduce((best, cur) =>
          Math.hypot(cur.x - c.x, cur.z - c.z) < Math.hypot(best.x - c.x, best.z - c.z)
            ? cur
            : best
        );
      }

      let desiredX = playerX + Math.cos((idx - 1) * 1.35 + Math.PI) * 2.8;
      let desiredZ = playerZ + Math.sin((idx - 1) * 1.35 + Math.PI) * 2.8;

      if (target && this.command !== 'follow') {
        const dx = target.x - c.x;
        const dz = target.z - c.z;
        const dist = Math.hypot(dx, dz);
        const preferred = c.role === 'metal_vanguard' ? 2.5 : 7.8;
        if (dist > preferred) {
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
        if (Math.hypot(dx, dz) > 0.3) c.rig.root.rotation.y = Math.atan2(dx, dz);
      }

      const mdx = desiredX - c.x;
      const mdz = desiredZ - c.z;
      const mdist = Math.hypot(mdx, mdz);
      if (mdist > 0.6) {
        const sx = (mdx / mdist) * 6.4 * dt;
        const sz = (mdz / mdist) * 6.4 * dt;
        if (grid.isWalkable(c.x + sx, c.z, 0.35)) c.x += sx;
        if (grid.isWalkable(c.x, c.z + sz, 0.35)) c.z += sz;
      }
      c.rig.root.position.set(c.x, 0, c.z);

      // Autonomous Support & SETUP ONLY (GDD 7.6: do NOT steal high-value reactions!)
      if (c.role === 'water_healer' && playerHpRatio < 0.72 && c.healTimer <= 0) {
        c.healTimer = 6.5;
        onHealPlayer(26, c);
        return;
      }

      if (c.role === 'wind_lightning_scout' && c.castTimer <= 0) {
        const pCell = grid.getCellAtWorld(playerX, playerZ);
        if (pCell && pCell.cloud === 'miasma') {
          c.castTimer = 2.8;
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
            toughnessDamage: 0,
            isFinisher: false,
            callout: '清风散瘴!',
          });
          return;
        }
      }

      if (!target || c.castTimer > 0) return;
      const tDist = Math.hypot(target.x - c.x, target.z - c.z);
      const tCell = grid.getCellAtWorld(target.x, target.z);

      if (c.role === 'metal_vanguard' && tDist < 8.5) {
        // Plant Bronze Metal Stake right near enemy to set up Red-Hot Quench or Lightning Net!
        const hasNearbyStake = constructs.some(
          (k) => k.type === 'metal_stake' && Math.hypot(k.x - target!.x, k.z - target!.z) < 3.0
        );
        c.castTimer = 3.2;
        onCast({
          companionId: c.id,
          companionName: c.nameZh,
          x: c.x,
          z: c.z,
          targetX: target.x + (Math.random() - 0.5) * 1.2,
          targetZ: target.z + (Math.random() - 0.5) * 1.2,
          element: 'metal',
          radius: 1.7,
          damage: 16,
          toughnessDamage: 10,
          isFinisher: false,
          spawnMetalStake: !hasNearbyStake,
          callout: !hasNearbyStake ? '铺底 · 立青铜金桩!' : '前排牵制!',
        });
      } else if (c.role === 'water_healer' && tDist < 13.5) {
        // Only wet enemies that are NOT currently primed with Red-Hot/Scorched (let player press E to detonate!)
        const isHotSetup = target.overheatActive || target.statuses.has('scorched') || tCell?.surface === 'fire';
        if (!isHotSetup) {
          c.castTimer = 3.4;
          onCast({
            companionId: c.id,
            companionName: c.nameZh,
            x: c.x,
            z: c.z,
            targetX: target.x,
            targetZ: target.z,
            element: 'water',
            radius: 2.3,
            damage: 9,
            toughnessDamage: 5,
            isFinisher: false,
            callout: '铺底 · 挂水洼!',
          });
        }
      } else if (c.role === 'wind_lightning_scout' && tDist < 14.5) {
        // Low-interference poke: gentle wind poke when no fire field would be hijacked
        if (tCell?.surface !== 'fire') {
          c.castTimer = 3.6;
          onCast({
            companionId: c.id,
            companionName: c.nameZh,
            x: c.x,
            z: c.z,
            targetX: target.x,
            targetZ: target.z,
            element: 'wind',
            radius: 2.2,
            damage: 12,
            toughnessDamage: 8,
            isFinisher: false,
            callout: '轻风牵制!',
          });
        }
      }
    });
  }
}

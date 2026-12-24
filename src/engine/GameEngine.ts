import * as THREE from 'three';
import {
  ComboAssistPrompt,
  ElementType,
  GameStats,
  ObjectiveItem,
  ReactionEvent,
  SkillCategory,
} from '../types/game';
import { ABILITIES, OFFHAND_ARTIFACTS, REACTION_META } from './ElementalRules';
import { ConstructSnapshot, SurfaceGrid } from './SurfaceGrid';
import { SurfaceRenderer } from './SurfaceRenderer';
import { ConstructManager } from './ConstructManager';
import { ParticleSystem } from './ParticleSystem';
import { AudioEngine } from './AudioEngine';
import { buildGreyboxWorld, getZoneAtZ, GreyboxWorld } from '../world/WorldBuilder';
import { Player } from '../entities/Player';
import { CompanionManager } from '../entities/CompanionManager';
import { EnemyManager } from '../entities/EnemyManager';
import { HUD, StartConfig } from '../ui/HUD';

interface Projectile {
  fromPlayerTeam: boolean;
  element: ElementType;
  category?: SkillCategory;
  x: number;
  y: number;
  z: number;
  vx: number;
  vz: number;
  damage: number;
  toughnessDamage: number;
  radius: number;
  isDebuffBrand?: boolean;
  mesh: THREE.Mesh;
  life: number;
}

export class GameEngine {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private sunLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private aimReticle: THREE.Mesh;

  private grid: SurfaceGrid;
  private surfaceRenderer: SurfaceRenderer;
  private constructs: ConstructManager;
  private particles: ParticleSystem;
  private audio: AudioEngine;
  private world: GreyboxWorld;
  private player: Player;
  private companions: CompanionManager;
  private enemies: EnemyManager;
  private hud: HUD;

  private projectiles: Projectile[] = [];
  private keys = new Set<string>();
  private mouseNdc = new THREE.Vector2(0, 0);
  private raycaster = new THREE.Raycaster();
  private groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private aimPoint = new THREE.Vector3(0, 0, 32);

  private rightMouseHeld = false;
  private spaceHeld = false;
  private started = false;
  private paused = false;
  private gameOver = false;
  private freeRoamAfterWin = false;

  // Game feel juice: Hitstop micro-freeze + Epiphany slow-mo + Camera shake
  private hitstopTimer = 0;
  private epiphanySlowTimer = 0;
  private shakeIntensity = 0;

  private currentComboPrompt: ComboAssistPrompt | null = null;
  private stats: GameStats = this.freshStats();
  private lastFrameTime = performance.now();

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xc8d4dd);
    this.scene.fog = new THREE.Fog(0xc8d4dd, 36, 78);

    this.camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / window.innerHeight,
      0.5,
      140
    );
    this.camera.position.set(0, 21, 52);

    this.hemiLight = new THREE.HemisphereLight(0xf6f8fc, 0x73706a, 0.95);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff4e0, 1.45);
    this.sunLight.position.set(18, 34, 24);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 5;
    this.sunLight.shadow.camera.far = 95;
    const d = 34;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    const retGeo = new THREE.RingGeometry(0.45, 0.62, 24);
    retGeo.rotateX(-Math.PI / 2);
    this.aimReticle = new THREE.Mesh(
      retGeo,
      new THREE.MeshBasicMaterial({
        color: 0xf6d365,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85,
      })
    );
    this.aimReticle.position.y = 0.14;
    this.scene.add(this.aimReticle);

    this.grid = new SurfaceGrid(80, 96, 1.0);
    this.surfaceRenderer = new SurfaceRenderer();
    this.constructs = new ConstructManager();
    this.particles = new ParticleSystem();
    this.audio = new AudioEngine();
    this.world = buildGreyboxWorld(this.grid);
    this.player = new Player();
    this.companions = new CompanionManager();
    this.enemies = new EnemyManager();

    this.scene.add(
      this.world.root,
      this.surfaceRenderer.group,
      this.constructs.group,
      this.particles.group,
      this.player.rig.root,
      this.companions.group,
      this.enemies.group
    );

    this.companions.spawnCompanions();
    this.enemies.spawnWorldEnemies();
    this.seedInitialConstructs();

    this.hud = new HUD({
      onStart: (cfg) => this.startSession(cfg),
      onChangeBuild: (dm, str, art) => {
        this.player.setBuild(dm, str, art);
        this.hud.pushFeed(
          `切换构筑：${ABILITIES[dm].keyLabel}主 · ${this.player.tierSpec.nameZh} · ${OFFHAND_ARTIFACTS[art].nameZh}`,
          ABILITIES[dm].cssColor
        );
      },
      onBasicAttack: () => this.performBasicAttack(),
      onUseSlot: (slot) => this.tryUsePlayerSlot(slot),
      onUseOffhand: () => this.tryUseOffhandArtifact(),
      onTriggerComboFinisher: () => this.tryTriggerComboFinisher(),
      onSquadCommand: (cmd) => {
        this.companions.command = cmd;
        const names = { combo: 'AI 自由铺底', focus: '集火光标目标', follow: '贴身护卫' };
        this.hud.pushFeed(`小队模式：${names[cmd]}`, '#38bdf8');
      },
      onEatFruit: () => this.handleEatFruit(),
      onLabTeleportBoss: () => this.teleportToBossArena(),
      onLabSpawnWave: () => {
        this.enemies.spawnCombatArenaWave(this.player.x, this.player.z);
        this.hud.pushFeed('【测试波次】已召唤集群棘妖 + 远程雷灵 + 重甲霸体青铜卫！', '#fb923c');
      },
      onLabRecruitAll: () => {
        this.companions.recruitAll(this.player.x, this.player.z);
        this.stats.companionsRecruited = this.companions.getRecruited().length;
        this.audio.playChime();
        this.hud.pushFeed('已招满 3 位 AI 铺底队友！造出前置相态后按 [E] 一键协同引爆！', '#38bdf8');
      },
      onLabToggleDayNight: () => {
        const isDay = this.player.survival.timeOfDay >= 6 && this.player.survival.timeOfDay < 19;
        this.player.survival.timeOfDay = isDay ? 1.5 : 14.0;
        this.hud.pushFeed(
          isDay ? '切换至深夜 (01:30 · 4°C)，注意潮湿失温！' : '切换至正午晴天 (14:00 · 26°C)',
          '#93c5fd'
        );
      },
      onLabRestoreAll: () => {
        this.player.hp = this.player.maxHp;
        this.player.focus = this.player.maxFocus;
        this.player.survival.hunger = 100;
        this.player.survival.bodyTempC = 36.8;
        this.companions.companions.forEach((c) => {
          c.hp = c.maxHp;
          c.downedTimer = 0;
          c.rig.body.rotation.x = 0;
        });
        this.hud.pushFeed('小队生命/专注/体温已补满！', '#4ade80');
      },
      onRestart: () => this.resetWorld(),
      onContinueFreeRoam: () => {
        this.freeRoamAfterWin = true;
        this.gameOver = false;
      },
    });

    this.bindInputs(canvas);
    this.surfaceRenderer.sync(this.grid, 0.016);
    this.animate();
  }

  private seedInitialConstructs(): void {
    // Place 2 Bronze Metal Stakes near Zone 1/4 practice zones so players immediately see 3D stakes!
    this.constructs.spawn('metal_stake', 4.5, 29.0);
    this.constructs.spawn('metal_stake', -5.5, -33.0);
  }

  private freshStats(): GameStats {
    return {
      reactionsTriggered: 0,
      quenchExplosions: 0,
      wildfires: 0,
      electroChains: 0,
      kilnPetrifies: 0,
      bellowsFlares: 0,
      wallSlams: 0,
      perfectDodges: 0,
      guardBreaks: 0,
      epiphaniesUnlocked: 0,
      comboFinishersUsed: 0,
      enemiesDefeated: 0,
      companionsRecruited: 0,
      fruitsRoasted: 0,
      elapsedSeconds: 0,
    };
  }

  private getConstructSnapshots(): ConstructSnapshot[] {
    return this.constructs.constructs.map((c) => ({
      id: c.id,
      type: c.type,
      x: c.x,
      z: c.z,
      redHot: c.redHotTimer > 0,
      effectRadius: c.effectRadius,
    }));
  }

  private startSession(cfg: StartConfig): void {
    this.audio.unlock();
    this.started = true;
    this.gameOver = false;
    this.freeRoamAfterWin = false;
    this.player.setBuild(cfg.dayMaster, cfg.strength, cfg.artifact);

    if (cfg.mode === 'arena') {
      this.companions.recruitAll(0, 32);
      this.stats.companionsRecruited = 3;
      this.player.resetTo(0, 32, true);
      this.enemies.spawnCombatArenaWave(0, 32);
      this.hud.pushFeed(
        `战斗测试启动！左键三段斩 · 1-4 本命招式 · Q 副手法器 · E 一键召队友协同引爆！`,
        '#e2a846'
      );
    } else if (cfg.mode === 'boss_rush') {
      this.teleportToBossArena();
    } else {
      this.player.resetTo(0, 36, true);
      this.hud.pushFeed(
        `营地起步：按 F 招揽队友，体验 ${ABILITIES[cfg.dayMaster].keyLabel}主(${this.player.tierSpec.nameZh}) 实战顿悟！`,
        '#e2a846'
      );
    }
  }

  private teleportToBossArena(): void {
    this.openCrucibleGate();
    this.player.resetTo(0, -27.5, true);
    this.companions.recruitAll(0, -27.5);
    this.stats.companionsRecruited = 3;
    // Plant 1 Earth Pillar + 1 Metal Stake in Boss Arena as live spatial cues!
    this.constructs.spawn('earth_pillar', -4.5, -30.0);
    this.constructs.spawn('metal_stake', 3.5, -33.5);
    this.hud.pushFeed(
      '已进入机制型熔炉首领擂台！注意：高热过载泼水/[E]淬爆削韧；全屏雷暴躲进土柱绝缘圈！',
      '#fb923c'
    );
  }

  private resetWorld(): void {
    this.scene.remove(this.world.root);
    this.projectiles.forEach((p) => this.scene.remove(p.mesh));
    this.projectiles = [];
    this.constructs.clear();

    this.grid = new SurfaceGrid(80, 96, 1.0);
    this.world = buildGreyboxWorld(this.grid);
    this.scene.add(this.world.root);

    this.player.masteryProgress = { damage: 0, field: 0, buff: 0, debuff: 0 };
    this.player.evolvedCategories.clear();
    this.player.resetTo(0, 32, true);
    this.companions.spawnCompanions();
    this.enemies.spawnWorldEnemies();
    this.seedInitialConstructs();
    this.stats = this.freshStats();
    this.gameOver = false;
    this.freeRoamAfterWin = false;
    this.companions.recruitAll(0, 32);
    this.stats.companionsRecruited = 3;
  }

  private bindInputs(canvas: HTMLCanvasElement): void {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    window.addEventListener('keydown', (e) => {
      const code = e.code;
      if (code === 'Tab') {
        e.preventDefault();
        this.paused = this.hud.toggleCodex();
        return;
      }
      if (!this.started || this.hud.isCodexOpen() || this.gameOver) return;

      this.keys.add(code);
      if (code === 'Space') {
        e.preventDefault();
        this.spaceHeld = true;
      }
      if (code === 'ShiftLeft' || code === 'ShiftRight') {
        const { mx, mz } = this.getMoveVector();
        if (this.player.tryDash(mx, mz)) {
          this.audio.playDash();
          this.particles.burst(this.player.x, 0.4, this.player.z, 0xfef3c7, 8, 4.5, 6, 0.7);
        }
      }
      if (code === 'Digit1') this.tryUsePlayerSlot(1);
      if (code === 'Digit2') this.tryUsePlayerSlot(2);
      if (code === 'Digit3') this.tryUsePlayerSlot(3);
      if (code === 'Digit4') this.tryUsePlayerSlot(4);
      if (code === 'KeyQ') this.tryUseOffhandArtifact();
      if (code === 'KeyE') this.tryTriggerComboFinisher();
      if (code === 'KeyF') this.handleInteract();
      if (code === 'KeyR') this.handleEatFruit();
      if (code === 'KeyJ') this.performBasicAttack();

      if (code === 'KeyZ') this.companions.command = 'combo';
      if (code === 'KeyX') this.companions.command = 'focus';
      if (code === 'KeyC') this.companions.command = 'follow';
      if (code === 'KeyM') this.audio.setMuted(!this.audio.muted);
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
      if (e.code === 'Space') this.spaceHeld = false;
    });

    canvas.addEventListener('mousemove', (e) => {
      this.mouseNdc.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.mouseNdc.y = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    canvas.addEventListener('mousedown', (e) => {
      if (!this.started || this.hud.isCodexOpen() || this.gameOver) return;
      this.audio.unlock();
      if (e.button === 0) {
        this.performBasicAttack();
      } else if (e.button === 2) {
        this.rightMouseHeld = true;
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (e.button === 2) this.rightMouseHeld = false;
    });

    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  private getMoveVector(): { mx: number; mz: number } {
    let mx = 0;
    let mz = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) mz -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) mz += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) mx -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) mx += 1;
    return { mx, mz };
  }

  private updateAimPoint(): void {
    this.raycaster.setFromCamera(this.mouseNdc, this.camera);
    const hit = new THREE.Vector3();
    if (this.raycaster.ray.intersectPlane(this.groundPlane, hit)) {
      const dx = hit.x - this.player.x;
      const dz = hit.z - this.player.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 17) {
        hit.x = this.player.x + (dx / dist) * 17;
        hit.z = this.player.z + (dz / dist) * 17;
      }
      this.aimPoint.copy(hit);
      this.aimReticle.position.set(hit.x, 0.14, hit.z);
      (this.aimReticle.material as THREE.MeshBasicMaterial).color.setHex(
        ABILITIES[this.player.dayMaster].color
      );
    }
  }

  private performBasicAttack(): void {
    const atk = this.player.tryBasicAttack();
    if (!atk) return;

    const fxColor = atk.imbuedElement ? ABILITIES[atk.imbuedElement].color : 0xf3f1eb;
    this.particles.spawnSlashArc(
      this.player.x,
      this.player.z,
      this.player.facingAngle,
      fxColor,
      atk.range,
      atk.step
    );
    this.audio.playHit(atk.step === 3);

    // 3rd hit imbues Day Master element slightly onto ground right in front of player!
    if (atk.imbuedElement) {
      const gx = this.player.x + Math.sin(this.player.facingAngle) * 2.1;
      const gz = this.player.z + Math.cos(this.player.facingAngle) * 2.1;
      const res = this.grid.applyElement(gx, gz, 1.5, atk.imbuedElement, this.getConstructSnapshots());
      this.processConstructAndReactionResults(gx, gz, 1.5, atk.imbuedElement, res, true);
    }

    const fwdX = Math.sin(this.player.facingAngle);
    const fwdZ = Math.cos(this.player.facingAngle);

    let hitAny = false;
    for (const e of this.enemies.enemies) {
      if (!e.alive) continue;
      const dx = e.x - this.player.x;
      const dz = e.z - this.player.z;
      const dist = Math.hypot(dx, dz);
      if (dist > atk.range + e.radius) continue;

      const dot = (dx / Math.max(0.01, dist)) * fwdX + (dz / Math.max(0.01, dist)) * fwdZ;
      if (dot < Math.cos(atk.arcHalfAngle) && dist > 1.2) continue;

      hitAny = true;
      const out = this.enemies.damageEnemy(e, atk.damage, atk.imbuedElement, atk.toughnessDamage);
      this.handleEnemyHitOutcome(e, out);
    }

    if (hitAny && atk.step === 3) {
      this.hitstopTimer = 0.04;
      this.shakeIntensity = Math.max(this.shakeIntensity, 0.22);
    }
  }

  private tryUsePlayerSlot(slot: 1 | 2 | 3 | 4): void {
    if (!this.player.canUseSlot(slot)) return;

    const spec = this.player.getSkillBySlot(slot);
    const evolved = this.player.isSlotEvolved(slot);
    const tier = this.player.tierSpec;
    const element = this.player.dayMaster;

    this.player.triggerSlotCooldown(slot);
    this.audio.playCast(element);

    const tx = this.aimPoint.x;
    const tz = this.aimPoint.z;

    // Record mastery progress -> check for Mid-Combat Epiphany!
    const epiphany = this.player.recordSkillMastery(spec.category, 1.0);
    if (epiphany) this.triggerMidCombatEpiphany(epiphany.evolvedNameZh, element);

    if (spec.category === 'buff') {
      this.player.activateAura(element, evolved);
      const col = ABILITIES[element].color;
      this.particles.spawnShockwave(this.player.x, this.player.z, col, 4.5);
      this.particles.burst(this.player.x, 1.0, this.player.z, col, 20, 4.5, 6, 1.0);
      this.hud.spawnWorldCallout(
        `${evolved ? spec.evolvedNameZh : spec.baseNameZh} · 全队光环!`,
        this.player.x,
        2.4,
        this.player.z,
        ABILITIES[element].cssColor,
        1.3
      );

      // Evolved Fire Buff spawns Floating Hearth Lantern!
      if (element === 'fire' && evolved) {
        this.constructs.spawn('hearth_lantern', this.player.x + 1.5, this.player.z);
        this.hud.pushFeed('🏮 浮游火灯已升空！持续回温、烤果并自动精准点射火星！', '#fb923c');
      }
      return;
    }

    if (spec.category === 'field') {
      const fieldRad = spec.radius * tier.fieldScale * (evolved ? 1.25 : 1.0);

      // Smart Earth Split: dry land -> 3D Earth Pillar (cap 2), water -> Mud Surface!
      if (element === 'earth') {
        const cell = this.grid.getCellAtWorld(tx, tz);
        if (cell && (cell.surface === 'water' || cell.surface === 'electrified_water')) {
          this.resolveElementalImpact(tx, tz, fieldRad, 'earth', spec.baseDamage, spec.toughnessDamage, true, this.player.x, this.player.z);
        } else {
          this.constructs.spawn('earth_pillar', tx, tz, tier.fieldScale * (evolved ? 1.35 : 1.0));
          this.particles.burst(tx, 0.8, tz, 0xb08968, 22, 5.5, 11, 1.1);
          this.resolveElementalImpact(tx, tz, fieldRad * 0.85, 'earth', spec.baseDamage, spec.toughnessDamage, true, this.player.x, this.player.z);
        }
        return;
      }

      // Metal Field: plant 3D Bronze Metal Stake (cap 4)! Evolved plants twin stakes!
      if (element === 'metal') {
        this.constructs.spawn('metal_stake', tx, tz, tier.fieldScale);
        if (evolved) {
          this.constructs.spawn('metal_stake', tx + 2.2, tz, tier.fieldScale);
        }
        this.particles.burst(tx, 1.0, tz, 0xeab308, 18, 5.5, 10, 1.0);
        this.resolveElementalImpact(tx, tz, fieldRad, 'metal', spec.baseDamage, spec.toughnessDamage, true, this.player.x, this.player.z);
        return;
      }

      // Evolved Water Field: Spirit Spring Construct!
      if (element === 'water' && evolved) {
        this.constructs.spawn('spirit_spring', tx, tz);
        this.hud.pushFeed('⛲ 甘霖灵泉已立起！持续渗水铺导电网并治愈全队！', '#38bdf8');
      }

      // Evolved Fire Field: Flame Wall (3 aligned fire bursts)!
      if (element === 'fire' && evolved) {
        const perpX = Math.cos(this.player.facingAngle);
        const perpZ = -Math.sin(this.player.facingAngle);
        for (const off of [-2.4, 0, 2.4]) {
          this.resolveElementalImpact(
            tx + perpX * off,
            tz + perpZ * off,
            2.1,
            'fire',
            Math.round(spec.baseDamage * tier.damageMult),
            spec.toughnessDamage,
            true,
            this.player.x,
            this.player.z
          );
        }
        return;
      }

      this.resolveElementalImpact(
        tx,
        tz,
        fieldRad,
        element,
        Math.round(spec.baseDamage * tier.damageMult),
        spec.toughnessDamage,
        true,
        this.player.x,
        this.player.z
      );
      return;
    }

    // Slot 1 (Damage) or Slot 4 (Debuff Brand)
    const isDebuff = spec.category === 'debuff';
    const dmgScale = isDebuff ? tier.debuffMult : tier.damageMult;
    const dmg = Math.round(spec.baseDamage * dmgScale * (evolved ? 1.45 : 1.0));
    const tough = Math.round(spec.toughnessDamage * (evolved ? 1.5 : 1.0));
    const rad = spec.radius * (isDebuff ? 1.0 : tier.fieldScale) * (evolved ? 1.3 : 1.0);

    if (spec.projectileSpeed > 0) {
      this.spawnProjectile(
        true,
        element,
        this.player.x,
        this.player.z,
        tx,
        tz,
        spec.projectileSpeed,
        dmg,
        tough,
        rad,
        isDebuff,
        spec.category
      );
      // Evolved slot 1 fires wide triple fan wave!
      if (!isDebuff && evolved) {
        const baseAng = Math.atan2(tz - this.player.z, tx - this.player.x);
        for (const off of [-0.28, 0.28]) {
          const ang = baseAng + off;
          this.spawnProjectile(
            true,
            element,
            this.player.x,
            this.player.z,
            this.player.x + Math.cos(ang) * 14,
            this.player.z + Math.sin(ang) * 14,
            spec.projectileSpeed,
            Math.round(dmg * 0.8),
            Math.round(tough * 0.8),
            rad * 0.9,
            false,
            spec.category
          );
        }
      }
    } else {
      this.resolveElementalImpact(tx, tz, rad, element, dmg, tough, true, this.player.x, this.player.z, isDebuff);
    }
  }

  private tryUseOffhandArtifact(): void {
    if (!this.player.canUseOffhand()) return;
    const art = OFFHAND_ARTIFACTS[this.player.offhandArtifact];
    this.player.triggerOffhandCooldown();
    this.audio.playCast(art.element);

    const tx = this.aimPoint.x;
    const tz = this.aimPoint.z;
    const eff = this.player.tierSpec.artifactEfficiency;
    const dmg = Math.round(art.damage * eff);
    const tough = Math.round(art.toughnessDamage * eff);

    if (art.element === 'lightning') {
      this.particles.spawnLightningBolt(tx, 9.5, tz, tx, 0.2, tz, 0xfef08a);
    } else if (art.element === 'earth') {
      const cell = this.grid.getCellAtWorld(tx, tz);
      if (!cell || (cell.surface !== 'water' && cell.surface !== 'electrified_water')) {
        this.constructs.spawn('earth_pillar', tx, tz, eff);
      }
    } else if (art.element === 'metal') {
      this.constructs.spawn('metal_stake', tx, tz, eff);
    }

    this.resolveElementalImpact(tx, tz, art.radius, art.element, dmg, tough, true, this.player.x, this.player.z);
  }

  private tryTriggerComboFinisher(): void {
    if (this.player.comboAssistCooldown > 0) return;
    if (!this.currentComboPrompt) {
      this.hud.spawnWorldCallout('需先铺前置相态(赤热/水/藤/火)', this.player.x, 2.3, this.player.z, '#b0aea6', 1.0);
      return;
    }

    this.player.comboAssistCooldown = 2.8;
    this.stats.comboFinishersUsed++;
    const prompt = this.currentComboPrompt;
    this.companions.executeComboFinisher(prompt, (req) => {
      this.audio.playCast(req.element);
      if (req.callout) {
        this.hud.spawnWorldCallout(
          `✨ ${req.companionName}: ${req.callout}`,
          req.targetX,
          2.6,
          req.targetZ,
          prompt.accentCss,
          1.35
        );
      }
      if (req.element === 'lightning') {
        this.particles.spawnLightningBolt(req.x, 1.5, req.z, req.targetX, 0.4, req.targetZ, 0xfef08a);
      }
      const buffScale = this.player.activeAura ? 1.25 * this.player.tierSpec.buffMult : 1.0;
      this.resolveElementalImpact(
        req.targetX,
        req.targetZ,
        req.radius,
        req.element,
        Math.round(req.damage * buffScale),
        Math.round(req.toughnessDamage * buffScale),
        true,
        req.x,
        req.z
      );
      this.hitstopTimer = 0.055;
      this.shakeIntensity = Math.max(this.shakeIntensity, 0.45);
    });
  }

  private triggerMidCombatEpiphany(evolvedName: string, element: ElementType): void {
    this.stats.epiphaniesUnlocked++;
    this.epiphanySlowTimer = 0.55;
    this.audio.playChime();
    this.particles.spawnShockwave(this.player.x, this.player.z, 0xfbbf24, 6.0);
    this.particles.burst(this.player.x, 1.4, this.player.z, ABILITIES[element].color, 34, 7.0, 7, 1.2);
    this.hud.showEpiphanyBanner(`领悟中阶招式：【${evolvedName}】！`);
    this.hud.pushFeed(`✦ 临阵顿悟！领悟中阶招式【${evolvedName}】！`, '#fbbf24');
  }

  private spawnProjectile(
    fromPlayerTeam: boolean,
    element: ElementType,
    sx: number,
    sz: number,
    tx: number,
    tz: number,
    speed: number,
    damage: number,
    toughnessDamage: number,
    radius: number,
    isDebuffBrand = false,
    category?: SkillCategory
  ): void {
    const col = ABILITIES[element].color;
    const mesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(isDebuffBrand ? 0.24 : 0.32, 0),
      new THREE.MeshBasicMaterial({ color: col })
    );
    mesh.position.set(sx, 1.05, sz);
    this.scene.add(mesh);

    const dx = tx - sx;
    const dz = tz - sz;
    const dist = Math.max(0.1, Math.hypot(dx, dz));
    const maxLife = Math.min(1.6, dist / speed);

    this.projectiles.push({
      fromPlayerTeam,
      element,
      category,
      x: sx,
      y: 1.05,
      z: sz,
      vx: (dx / dist) * speed,
      vz: (dz / dist) * speed,
      damage,
      toughnessDamage,
      radius,
      isDebuffBrand,
      mesh,
      life: maxLife,
    });
  }

  private resolveElementalImpact(
    x: number,
    z: number,
    radius: number,
    element: ElementType,
    baseDamage: number,
    toughnessDamage: number,
    fromPlayerTeam: boolean,
    casterX: number,
    casterZ: number,
    isDebuffBrand = false
  ): void {
    const col = ABILITIES[element].color;
    this.particles.burst(x, 0.5, z, col, 16, 5.4, 9.5, 0.95);
    this.particles.spawnShockwave(x, z, col, radius * 0.92);

    const windDir = element === 'wind' ? { x: x - casterX, z: z - casterZ } : undefined;
    const res = this.grid.applyElement(x, z, radius, element, this.getConstructSnapshots(), windDir);

    this.processConstructAndReactionResults(x, z, radius, element, res, fromPlayerTeam);
    this.checkEnvironmentalProps(x, z, radius, element, res.electrifiedCells);

    if (fromPlayerTeam) {
      for (const e of this.enemies.enemies) {
        if (!e.alive) continue;
        const dist = Math.hypot(e.x - x, e.z - z);
        const hitDirect = dist <= radius + e.radius;
        const hitByConduction =
          element === 'lightning' &&
          (res.electrifiedCells.some((c) => {
            const p = this.grid.gridToWorld(c.gx, c.gz);
            return Math.hypot(p.x - e.x, p.z - e.z) <= 1.35 + e.radius;
          }) ||
            res.electrifiedConstructIds.some((sid) => {
              const k = this.constructs.constructs.find((c) => c.id === sid);
              return k ? Math.hypot(k.x - e.x, k.z - e.z) <= k.effectRadius : false;
            }));

        if (!hitDirect && !hitByConduction) continue;

        // Explicit Debuff Brand application (Slot 4: 火印/水渍/缠足/泥印/金针)
        if (isDebuffBrand) {
          const brandDur = 7.0 * this.player.tierSpec.debuffMult;
          if (element === 'fire') this.enemies.applyStatus(e, 'scorched', brandDur);
          else if (element === 'water') this.enemies.applyStatus(e, 'wet', brandDur);
          else if (element === 'wood') this.enemies.applyStatus(e, 'entangled', 4.0);
          else if (element === 'earth') this.enemies.applyStatus(e, 'mudded', brandDur);
          else if (element === 'metal') this.enemies.applyStatus(e, 'conductive', brandDur);
        }

        const out = this.enemies.damageEnemy(
          e,
          baseDamage,
          element,
          toughnessDamage,
          hitByConduction && !hitDirect ? res.explosionId : undefined
        );
        this.handleEnemyHitOutcome(e, out);

        // Wind Knockback + Wall-Slam into Earth Pillars / Metal Stakes (GDD 7.3 & 7.5)!
        if (element === 'wind' && e.alive) {
          const pushDx = e.x - casterX;
          const pushDz = e.z - casterZ;
          const pLen = Math.max(0.1, Math.hypot(pushDx, pushDz));
          const { wallSlammed, hitConstruct } = this.enemies.pushEnemy(
            e,
            pushDx / pLen,
            pushDz / pLen,
            4.2,
            this.grid,
            this.constructs
          );
          if (wallSlammed) {
            this.stats.wallSlams++;
            const slam = this.enemies.damageEnemy(e, 34, 'earth', 38);
            this.hud.spawnWorldCallout(`💥 撞柱重创 -${slam.dealt}!`, e.x, 2.4, e.z, '#5eead4', 1.2);
            this.hitstopTimer = 0.05;
            this.shakeIntensity = Math.max(this.shakeIntensity, 0.4);
            this.player.restoreFocus(14);
            if (hitConstruct && hitConstruct.type === 'earth_pillar') {
              this.constructs.damageConstruct(hitConstruct, 22);
            }
            if (slam.guardBroken) this.onGuardBreak(e);
            if (slam.killed) this.onEnemyKilled(e.nameZh, e.isBoss);
          }
        }
      }
    } else {
      // Enemy spell damages player (with Perfect Dodge check!) & companions
      if (Math.hypot(this.player.x - x, this.player.z - z) <= radius + 0.5) {
        const resHit = this.player.takeElementalDamage(baseDamage, element);
        if (resHit.perfectDodged) {
          this.onPerfectDodge();
        } else if (resHit.dealt > 0) {
          this.hud.spawnWorldCallout(`-${resHit.dealt}`, this.player.x, 2.0, this.player.z, '#f87171', 0.9);
          this.shakeIntensity = Math.max(this.shakeIntensity, 0.25);
        }
      }
      for (const c of this.companions.getRecruited()) {
        if (Math.hypot(c.x - x, c.z - z) <= radius + 0.5) {
          this.companions.damageCompanion(c, Math.round(baseDamage * 0.75));
        }
      }
    }
  }

  private processConstructAndReactionResults(
    x: number,
    z: number,
    radius: number,
    element: ElementType,
    res: ReturnType<SurfaceGrid['applyElement']>,
    fromPlayerTeam: boolean
  ): void {
    const cInteract = this.constructs.interactElement(x, z, radius, element);

    // 3D Bronze Metal Stakes heated to Red-Hot!
    for (const st of cInteract.heatedStakes) {
      this.hud.spawnWorldCallout('♨️ 赤热灼金!', st.x, 2.4, st.z, '#f87171', 1.15);
      this.particles.burst(st.x, 1.4, st.z, 0xff5a1f, 18, 5, 8, 1.0);
      this.player.restoreFocus(10);
    }

    // 3D Red-Hot Metal Stakes quenched by Water -> MASSIVE QUENCH EXPLOSION + STEAM CLOUD!
    for (const st of cInteract.quenchedStakes) {
      this.grid.paintSurfaceCircle(st.x, st.z, 3.4, 'none', 0, 'steam', 9.0);
      const qEv: ReactionEvent = {
        explosionId: this.grid.allocExplosionId(),
        type: 'quench_explosion',
        gx: 0,
        gz: 0,
        worldX: st.x,
        worldZ: st.z,
        damage: Math.round(68 * this.player.tierSpec.damageMult),
        toughnessDamage: 52,
        radius: 4.5,
        chainCount: 1,
        labelZh: REACTION_META.quench_explosion.labelZh,
        color: REACTION_META.quench_explosion.color,
      };
      this.handleReactionEvent(qEv, fromPlayerTeam);
    }

    // Electrify reached Bronze Metal Stakes & draw crisp 3D lightning arcs between stakes!
    for (const sid of res.electrifiedConstructIds) {
      const st = this.constructs.constructs.find((c) => c.id === sid);
      if (st) {
        st.electrifiedTimer = 4.5;
        this.particles.spawnLightningBolt(x, 1.2, z, st.x, 1.4, st.z, 0xfef08a);
      }
    }

    for (const ev of res.events) {
      this.handleReactionEvent(ev, fromPlayerTeam);
    }

    if (element === 'lightning' && res.electrifiedCells.length > 1) {
      const step = Math.max(1, Math.floor(res.electrifiedCells.length / 8));
      for (let i = 0; i < res.electrifiedCells.length - step; i += step) {
        const a = this.grid.gridToWorld(res.electrifiedCells[i].gx, res.electrifiedCells[i].gz);
        const b = this.grid.gridToWorld(
          res.electrifiedCells[i + step].gx,
          res.electrifiedCells[i + step].gz
        );
        this.particles.spawnLightningBolt(a.x, 0.6, a.z, b.x, 0.6, b.z, 0xfef08a);
      }
    }
  }

  private handleEnemyHitOutcome(
    e: { x: number; z: number; nameZh: string; isBoss: boolean },
    out: ReturnType<EnemyManager['damageEnemy']>
  ): void {
    if (out.dealt > 0) {
      this.hud.spawnWorldCallout(
        `-${out.dealt}`,
        e.x,
        1.9,
        e.z,
        out.reaction ? REACTION_META[out.reaction].cssColor : '#ffffff',
        0.85
      );
      this.audio.playHit(Boolean(out.reaction));
    }
    if (out.reverseQuenchOnBoss) {
      this.hitstopTimer = 0.065;
      this.shakeIntensity = 0.6;
      this.particles.spawnShockwave(e.x, e.z, 0xff5a1f, 5.5);
      this.grid.paintSurfaceCircle(e.x, e.z, 3.6, 'none', 0, 'steam', 9.0);
      this.hud.pushFeed('💥 逆向骤冷淬爆！首领高热过载被强行浇爆，韧性条暴跌！', '#fb923c');
    }
    if (out.reaction) {
      this.stats.reactionsTriggered++;
      this.player.restoreFocus(REACTION_META[out.reaction].focusRestore * 0.6);
      this.hud.spawnWorldCallout(
        REACTION_META[out.reaction].labelZh,
        e.x,
        2.5,
        e.z,
        REACTION_META[out.reaction].cssColor,
        1.15
      );
      // Reactions also accelerate Mid-Combat Epiphany!
      const epi = this.player.recordSkillMastery('damage', 0.45);
      if (epi) this.triggerMidCombatEpiphany(epi.evolvedNameZh, this.player.dayMaster);
    }
    if (out.guardBroken) this.onGuardBreak(e);
    if (out.killed) this.onEnemyKilled(e.nameZh, e.isBoss);
  }

  private onGuardBreak(e: { x: number; z: number; nameZh: string }): void {
    this.stats.guardBreaks++;
    this.hitstopTimer = 0.065;
    this.shakeIntensity = Math.max(this.shakeIntensity, 0.5);
    this.audio.playChime();
    this.particles.spawnShockwave(e.x, e.z, 0xfbbf24, 4.8);
    this.hud.spawnWorldCallout('💥 韧性破防 · 易伤!', e.x, 2.9, e.z, '#fde047', 1.5);
    this.hud.pushFeed(`💥 ${e.nameZh} 韧性归零破防！进入 6.5 秒易伤窗口（可按 E 协同处决）！`, '#fde047');
  }

  private onPerfectDodge(): void {
    this.stats.perfectDodges++;
    this.audio.playChime();
    this.particles.spawnShockwave(this.player.x, this.player.z, 0xfef08a, 3.5);
    this.hud.spawnWorldCallout('⚡ 极限闪避! +28专注', this.player.x, 2.35, this.player.z, '#fef08a', 1.25);
    this.hud.pushFeed('⚡ 极限闪避触发！返还 28% 专注并进入免费微子弹时间！', '#fef08a');
  }

  private handleReactionEvent(ev: ReactionEvent, fromPlayerTeam: boolean): void {
    this.audio.playReaction(ev.type);
    this.particles.burst(ev.worldX, 0.7, ev.worldZ, ev.color, 22, 6.8, 9, 1.15);
    this.particles.spawnShockwave(ev.worldX, ev.worldZ, ev.color, ev.radius);

    const meta = REACTION_META[ev.type];
    this.hud.spawnWorldCallout(ev.labelZh, ev.worldX, 2.35, ev.worldZ, meta.cssColor, 1.25);
    this.hud.pushFeed(`${ev.labelZh} (${ev.chainCount} 格连锁)`, meta.cssColor);

    if (fromPlayerTeam) {
      this.stats.reactionsTriggered++;
      if (ev.type === 'quench_explosion') this.stats.quenchExplosions++;
      if (ev.type === 'wildfire') this.stats.wildfires++;
      if (ev.type === 'electro_conduction') this.stats.electroChains++;
      if (ev.type === 'kiln_petrify') this.stats.kilnPetrifies++;
      if (ev.type === 'bellows_flare') this.stats.bellowsFlares++;
      this.player.restoreFocus(meta.focusRestore);
    }

    if (
      ev.type === 'quench_explosion' ||
      ev.type === 'wildfire' ||
      ev.type === 'bellows_flare' ||
      ev.type === 'kiln_petrify' ||
      ev.type === 'timber_shatter'
    ) {
      if (ev.type === 'quench_explosion') this.hitstopTimer = 0.055;
      this.shakeIntensity = Math.max(
        this.shakeIntensity,
        ev.type === 'quench_explosion' ? 0.55 : 0.34
      );

      for (const e of this.enemies.enemies) {
        if (!e.alive) continue;
        if (Math.hypot(e.x - ev.worldX, e.z - ev.worldZ) <= ev.radius + e.radius) {
          if (ev.type === 'kiln_petrify') {
            this.enemies.applyStatus(e, 'petrified', 3.5);
          }
          // Pass explosionId to enforce GDD 7.5 Single-Explosion Anti-Overlap Dedup!
          const out = this.enemies.damageEnemy(
            e,
            ev.damage,
            undefined,
            ev.toughnessDamage,
            ev.explosionId
          );
          if (out.dealt > 0) {
            this.hud.spawnWorldCallout(`-${out.dealt}`, e.x, 2.1, e.z, meta.cssColor, 0.95);
          }
          if (out.guardBroken) this.onGuardBreak(e);
          if (out.killed) this.onEnemyKilled(e.nameZh, e.isBoss);
        }
      }
    }
  }

  private checkEnvironmentalProps(
    x: number,
    z: number,
    radius: number,
    element: ElementType,
    electrifiedCells: ReadonlyArray<{ gx: number; gz: number }>
  ): void {
    if (element === 'fire' || element === 'lightning') {
      for (const cf of this.world.campfires) {
        if (!cf.lit && Math.hypot(cf.x - x, cf.z - z) <= radius + 1.4) {
          cf.lit = true;
          cf.flame.visible = true;
          cf.light.intensity = 2.6;
          this.audio.playChime();
          this.hud.pushFeed('🔥 营火已点燃！靠近可回温、烘干潮湿并烤熟灵果！', '#fb923c');
        }
      }
      for (const br of this.world.brambles) {
        if (br.intact && Math.hypot(br.x - x, br.z - z) <= radius + 3.2) {
          br.intact = false;
          br.mesh.visible = false;
          this.grid.setBlockedRect(br.minX, br.maxX, br.minZ, br.maxZ, false);
          this.audio.playReaction('wildfire');
          this.particles.burst(br.x, 1.0, br.z, 0xff6b2b, 32, 7, 8, 1.3);
          this.hud.pushFeed('🔥 荆棘屏障已焚毁，北方通道开启！', '#fb923c');
        }
      }
    }

    for (const tr of this.world.fruitTrees) {
      const dist = Math.hypot(tr.x - x, tr.z - z);
      if (element === 'water' && !tr.bloomed && dist <= radius + 1.8) {
        tr.bloomed = true;
        tr.fruitsAvailable = 3;
        (tr.canopy.material as THREE.MeshStandardMaterial).color.setHex(0x2e8b57);
        tr.fruits.visible = true;
        this.audio.playChime();
        this.hud.pushFeed('🌿 水生木！枯树结出 3 颗灵果（按 F 采摘或吹风震落）', '#4ade80');
      } else if (element === 'wind' && tr.bloomed && tr.fruitsAvailable > 0 && dist <= radius + 2.2) {
        this.player.survival.rawFruits += tr.fruitsAvailable;
        const n = tr.fruitsAvailable;
        tr.fruitsAvailable = 0;
        tr.fruits.visible = false;
        tr.regrowTimer = 28;
        this.audio.playChime();
        this.hud.pushFeed(`🍃 御风震落灵果 ×${n}！`, '#5eead4');
      }
    }

    if (element === 'earth') {
      for (const v of this.world.miasmaVents) {
        if (!v.plugged && Math.hypot(v.x - x, v.z - z) <= radius + 1.5) {
          v.plugged = true;
          v.plugMesh.visible = true;
          this.audio.playReaction('earth_plug');
          this.hud.pushFeed('🪨 筑土封瘴！毒瘴泉眼已永久封堵！', '#d4a373');
        }
      }
    }

    if (element === 'lightning') {
      let newlyCharged = 0;
      for (const cond of this.world.conduits) {
        const directHit = Math.hypot(cond.x - x, cond.z - z) <= radius + 1.8;
        const netHit = electrifiedCells.some((c) => {
          const p = this.grid.gridToWorld(c.gx, c.gz);
          return Math.hypot(p.x - cond.x, p.z - cond.z) <= 2.4;
        });
        if (directHit || netHit) {
          if (cond.chargeTimer <= 0) newlyCharged++;
          cond.chargeTimer = 16.0;
          this.particles.spawnLightningBolt(cond.x, 0.5, cond.z, cond.x, 2.8, cond.z, 0xfef08a);
        }
      }
      if (newlyCharged > 0 && !this.world.crucibleGate.open) {
        const powered = this.world.conduits.filter((c) => c.chargeTimer > 0).length;
        if (powered === this.world.conduits.length) this.openCrucibleGate();
        else this.hud.pushFeed(`⚡ 已激活 ${powered}/3 座雷脉石柱！`, '#fde047');
      }
    }
  }

  private openCrucibleGate(): void {
    const gate = this.world.crucibleGate;
    if (gate.open) return;
    gate.open = true;
    this.world.conduits.forEach((c) => {
      c.locked = true;
      c.chargeTimer = 999;
    });
    this.grid.setBlockedRect(gate.minX, gate.maxX, gate.minZ, gate.maxZ, false);
    this.audio.playChime();
    this.hud.pushFeed('⚡ 熔炉首领封印大门已开启！', '#fde047');
  }

  private handleInteract(): void {
    for (const c of this.companions.companions) {
      if (!c.recruited && Math.hypot(c.x - this.player.x, c.z - this.player.z) <= 3.5) {
        this.companions.recruit(c);
        this.stats.companionsRecruited = this.companions.getRecruited().length;
        this.audio.playChime();
        this.hud.spawnWorldCallout(`🤝 ${c.nameZh} 入队!`, c.x, 2.5, c.z, c.accentCss, 1.5);
        this.hud.pushFeed(`🤝 招揽队友：${c.nameZh} (${c.baziTag})！`, c.accentCss);
        return;
      }
    }
    for (const tr of this.world.fruitTrees) {
      if (tr.bloomed && tr.fruitsAvailable > 0 && Math.hypot(tr.x - this.player.x, tr.z - this.player.z) <= 3.6) {
        this.player.survival.rawFruits += tr.fruitsAvailable;
        const n = tr.fruitsAvailable;
        tr.fruitsAvailable = 0;
        tr.fruits.visible = false;
        tr.regrowTimer = 28;
        this.audio.playChime();
        this.hud.pushFeed(`🍎 采摘生灵果 ×${n}！`, '#4ade80');
        return;
      }
    }
  }

  private handleEatFruit(): void {
    const res = this.player.eatFruit();
    if (!res.ate) {
      this.hud.pushFeed('背包暂无灵果！', '#b0aea6');
      return;
    }
    this.audio.playCook();
    this.hud.pushFeed(
      res.ate === 'roasted'
        ? `🍖 食用烤灵果：+${res.hpGained}生命 +${res.hungerGained}%饱腹！`
        : `🍎 食用生灵果：+${res.hpGained}生命`,
      '#fb923c'
    );
  }

  private getNearbyInteractionPrompt(): string | null {
    for (const c of this.companions.companions) {
      if (!c.recruited && Math.hypot(c.x - this.player.x, c.z - this.player.z) <= 3.5) {
        return `按 [F] 招揽队友：${c.nameZh}（${c.titleZh}）`;
      }
    }
    for (const tr of this.world.fruitTrees) {
      if (tr.bloomed && tr.fruitsAvailable > 0 && Math.hypot(tr.x - this.player.x, tr.z - this.player.z) <= 3.6) {
        return `按 [F] 采摘灵果 ×${tr.fruitsAvailable}`;
      }
    }
    return null;
  }

  private onEnemyKilled(nameZh: string, isBoss: boolean): void {
    this.stats.enemiesDefeated++;
    this.hud.pushFeed(`击破敌人：${nameZh}`, '#f87171');
    if (isBoss && !this.freeRoamAfterWin) {
      this.audio.playChime();
      this.gameOver = true;
      this.hud.showEndScreen(true, this.stats);
    }
  }

  private getObjectives(): ObjectiveItem[] {
    const items: Array<{ id: string; text: string; completed: boolean }> = [
      { id: 'combo', text: '打出一套三段普攻 + 本命技能(1-4) + [E]一键协同引爆', completed: this.stats.comboFinishersUsed >= 1 },
      { id: 'epiphany', text: '高频施法触发 1 次「临阵顿悟」升级中阶招式', completed: this.stats.epiphaniesUnlocked >= 1 },
      { id: 'dodge', text: '用 Shift 触发极限闪避，或用反应击破精英/Boss 韧性条', completed: this.stats.perfectDodges >= 1 || this.stats.guardBreaks >= 1 },
      { id: 'boss', text: '前往熔炉擂台击败机制型首领（测试过载淬爆与土柱防雷暴）', completed: Boolean(this.enemies.boss && !this.enemies.boss.alive) },
    ];
    let foundActive = false;
    return items.map((it) => {
      const active = !it.completed && !foundActive;
      if (active) foundActive = true;
      return { ...it, active };
    });
  }

  private updateDayNightLighting(): void {
    const t = this.player.survival.timeOfDay;
    const daylight = Math.max(0, Math.sin(((t - 6) / 24) * Math.PI * 2));
    const sunAngle = ((t - 6) / 12) * Math.PI;

    this.sunLight.position.set(
      this.player.x + Math.cos(sunAngle) * 24,
      14 + daylight * 24,
      this.player.z + 18
    );
    this.sunLight.target.position.set(this.player.x, 0, this.player.z);
    this.sunLight.intensity = 0.45 + daylight * 1.15;
    this.hemiLight.intensity = 0.48 + daylight * 0.55;

    const skyCol = new THREE.Color().lerpColors(
      new THREE.Color(0x1f2a3c),
      new THREE.Color(0xc8d4dd),
      Math.pow(daylight, 0.65)
    );
    this.scene.background = skyCol;
    (this.scene.fog as THREE.Fog).color.copy(skyCol);
  }

  private animate = (): void => {
    requestAnimationFrame(this.animate);

    const now = performance.now();
    const realDt = Math.min(0.05, (now - this.lastFrameTime) / 1000);
    this.lastFrameTime = now;

    // Hitstop micro-freeze for crisp action impact!
    if (this.hitstopTimer > 0) {
      this.hitstopTimer = Math.max(0, this.hitstopTimer - realDt);
      this.renderer.render(this.scene, this.camera);
      return;
    }

    if (this.epiphanySlowTimer > 0) {
      this.epiphanySlowTimer = Math.max(0, this.epiphanySlowTimer - realDt);
    }

    const bulletTime =
      this.started &&
      !this.paused &&
      !this.gameOver &&
      (this.player.freeBulletTimeTimer > 0 ||
        ((this.rightMouseHeld || this.spaceHeld) && this.player.focus > 3));

    this.audio.setBulletTime(bulletTime);
    const timeScale = this.epiphanySlowTimer > 0 ? 0.15 : bulletTime ? 0.2 : 1.0;
    const worldDt = this.started && !this.paused && !this.gameOver ? realDt * timeScale : 0;

    if (this.started && !this.paused && !this.gameOver) {
      this.stats.elapsedSeconds += realDt;
      this.updateAimPoint();

      const nearWarmth =
        this.constructs.isNearHearthLantern(this.player.x, this.player.z) ||
        this.world.campfires.some(
          (cf) => cf.lit && Math.hypot(cf.x - this.player.x, cf.z - this.player.z) <= 4.5
        );

      const { mx, mz } = this.getMoveVector();
      const playerTick = this.player.update(
        worldDt,
        realDt,
        mx,
        mz,
        this.aimPoint.x,
        this.aimPoint.z,
        this.grid,
        bulletTime,
        nearWarmth
      );

      if (playerTick.roastedCount > 0) {
        this.stats.fruitsRoasted += playerTick.roastedCount;
        this.audio.playCook();
        this.hud.spawnWorldCallout('🍖 灵果烤熟!', this.player.x, 2.3, this.player.z, '#fb923c', 1.2);
      }

      if (this.player.hp <= 0) {
        this.gameOver = true;
        this.hud.showEndScreen(false, this.stats);
      }

      const { waveEvents } = this.grid.update(worldDt);
      for (const ev of waveEvents) this.handleReactionEvent(ev, true);

      // Update 3D Constructs (Hearth Lantern auto-sparks & Spirit Spring auto-water/heal!)
      this.constructs.update(
        worldDt,
        (lantern) => {
          const target = this.enemies.enemies.find(
            (e) => e.alive && Math.hypot(e.x - lantern.x, e.z - lantern.z) <= 8.5
          );
          if (target) {
            this.spawnProjectile(true, 'fire', lantern.x, lantern.z, target.x, target.z, 22, 16, 6, 1.5);
          }
        },
        (spring) => {
          this.grid.paintSurfaceCircle(spring.x, spring.z, 3.0, 'water', 10);
          if (Math.hypot(this.player.x - spring.x, this.player.z - spring.z) <= spring.effectRadius) {
            this.player.heal(10);
          }
        }
      );

      // Update world props
      for (const v of this.world.miasmaVents) {
        if (v.plugged) continue;
        v.emitAccum += worldDt;
        if (v.emitAccum >= 5.5) {
          v.emitAccum = 0;
          this.grid.paintSurfaceCircle(v.x, v.z, 2.7, 'none', 0, 'miasma', 12);
        }
      }
      for (const cf of this.world.campfires) {
        if (cf.lit) cf.flame.scale.y = 0.85 + Math.sin(now * 0.018) * 0.22;
      }
      for (const cond of this.world.conduits) {
        if (!cond.locked && cond.chargeTimer > 0) cond.chargeTimer = Math.max(0, cond.chargeTimer - worldDt);
        const active = cond.locked || cond.chargeTimer > 0;
        const cMat = cond.crystal.material as THREE.MeshStandardMaterial;
        cMat.emissive.setHex(active ? 0xfacc15 : 0x000000);
        cMat.emissiveIntensity = active ? 1.2 : 0;
        cond.light.intensity = active ? 2.4 : 0;
        cond.crystal.rotation.y += realDt * (active ? 4.5 : 0.8);
      }
      if (this.world.crucibleGate.open && this.world.crucibleGate.openProgress < 1) {
        this.world.crucibleGate.openProgress = Math.min(1, this.world.crucibleGate.openProgress + worldDt * 1.2);
        this.world.crucibleGate.barrier.position.y = -this.world.crucibleGate.openProgress * 4.5;
      }

      // Update AI Setup Squad + refresh [E] Combo Finisher Prompt
      this.companions.update(
        worldDt,
        this.player.x,
        this.player.z,
        this.player.hp / this.player.maxHp,
        this.aimPoint.x,
        this.aimPoint.z,
        this.enemies.enemies,
        this.constructs.constructs,
        this.grid,
        (req) => {
          if (req.spawnMetalStake) {
            this.constructs.spawn('metal_stake', req.targetX, req.targetZ);
          }
          if (req.callout) {
            this.hud.spawnWorldCallout(
              `${req.companionName}: ${req.callout}`,
              req.x,
              2.35,
              req.z,
              ABILITIES[req.element].cssColor,
              1.1
            );
          }
          this.resolveElementalImpact(
            req.targetX,
            req.targetZ,
            req.radius,
            req.element,
            req.damage,
            req.toughnessDamage,
            true,
            req.x,
            req.z
          );
        },
        (amount, comp) => {
          this.player.heal(amount);
          this.particles.burst(this.player.x, 1.0, this.player.z, 0x38bdf8, 16, 4, 5, 0.9);
          this.hud.spawnWorldCallout(`${comp.nameZh}: 甘霖 +${amount}`, this.player.x, 2.4, this.player.z, '#38bdf8', 1.2);
        }
      );

      this.currentComboPrompt = this.companions.findAvailableComboAssist(
        this.player.x,
        this.player.z,
        this.enemies.enemies,
        this.constructs.constructs,
        this.grid
      );

      const squadTargets: Array<{ id: string; x: number; z: number; isPlayer: boolean }> = [
        { id: 'player', x: this.player.x, z: this.player.z, isPlayer: true },
        ...this.companions
          .getRecruited()
          .filter((c) => c.downedTimer <= 0)
          .map((c) => ({ id: c.id, x: c.x, z: c.z, isPlayer: false })),
      ];

      const { killedByDoT } = this.enemies.update(
        worldDt,
        squadTargets,
        this.grid,
        (req) => {
          this.spawnProjectile(false, req.element, req.x, req.z, req.targetX, req.targetZ, req.speed, req.damage, 0, req.radius);
        },
        (surf) => {
          this.grid.applyElement(surf.x, surf.z, surf.radius, surf.element, this.getConstructSnapshots());
        },
        (targetId, dmg, el) => {
          if (targetId === 'player') {
            const hit = this.player.takeElementalDamage(dmg, el);
            if (hit.perfectDodged) this.onPerfectDodge();
            else if (hit.dealt > 0) {
              this.hud.spawnWorldCallout(`-${hit.dealt}`, this.player.x, 2.0, this.player.z, '#f87171', 0.9);
              this.shakeIntensity = Math.max(this.shakeIntensity, 0.22);
            }
          } else {
            const comp = this.companions.companions.find((c) => c.id === targetId);
            if (comp) this.companions.damageCompanion(comp, dmg);
          }
        },
        (phase) => {
          this.audio.playBossRoar();
          this.shakeIntensity = 0.6;
          this.hud.pushFeed(`⚠️ 首领进入 PHASE ${phase}！`, '#fb923c');
        },
        (mechEv) => {
          if (mechEv === 'overheat_start') {
            this.audio.playBossRoar();
            this.hud.pushFeed('🔥 首领高热过载（移动赤热态）！泼水或按 [E] 召青霖打逆向淬爆！', '#ff5a1f');
          } else if (mechEv === 'storm_telegraph') {
            this.audio.playBossRoar();
            this.hud.pushFeed('⚡ 警报：全屏雷暴 3.8s 后降临！快立「土柱」躲进土柱绝缘安全区！', '#fde047');
          } else if (mechEv === 'storm_detonate') {
            this.audio.playReaction('electro_conduction');
            this.shakeIntensity = 0.7;
            // Arena-wide lightning storm visuals
            for (let i = 0; i < 10; i++) {
              const rx = (Math.random() - 0.5) * 24;
              const rz = -35 + (Math.random() - 0.5) * 16;
              this.particles.spawnLightningBolt(rx, 11, rz, rx, 0.2, rz, 0xfef08a);
            }
            if (this.constructs.isProtectedByEarthPillar(this.player.x, this.player.z)) {
              this.hud.spawnWorldCallout('🛡️ 土柱绝缘免疫雷暴!', this.player.x, 2.5, this.player.z, '#d4a373', 1.6);
              this.hud.pushFeed('🛡️ 成功依托土柱绝缘安全区免疫全屏雷暴！', '#d4a373');
            } else {
              const hit = this.player.takeElementalDamage(34, 'lightning');
              if (hit.perfectDodged) this.onPerfectDodge();
              else if (hit.dealt > 0) {
                this.hud.spawnWorldCallout(`⚡ 雷暴重创 -${hit.dealt}!`, this.player.x, 2.3, this.player.z, '#f87171', 1.3);
              }
            }
          }
        }
      );

      for (const dead of killedByDoT) this.onEnemyKilled(dead.nameZh, dead.isBoss);

      this.updateProjectiles(worldDt);
      this.updateDayNightLighting();
    }

    if (this.shakeIntensity > 0) this.shakeIntensity = Math.max(0, this.shakeIntensity - realDt * 2.4);
    const sx = (Math.random() - 0.5) * this.shakeIntensity;
    const sz = (Math.random() - 0.5) * this.shakeIntensity;
    this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, this.player.x + sx, Math.min(1, realDt * 8));
    this.camera.position.y = THREE.MathUtils.lerp(this.camera.position.y, bulletTime ? 18.6 : 20.5, Math.min(1, realDt * 6));
    this.camera.position.z = THREE.MathUtils.lerp(this.camera.position.z, this.player.z + 15.5 + sz, Math.min(1, realDt * 8));
    this.camera.lookAt(this.player.x, 0.4, this.player.z - 1.5);

    this.surfaceRenderer.sync(this.grid, worldDt || realDt * 0.25);
    let preview = null;
    if (bulletTime) {
      const el = this.player.dayMaster;
      preview = this.grid.previewElement(
        this.aimPoint.x,
        this.aimPoint.z,
        2.5 * this.player.tierSpec.fieldScale,
        el,
        this.enemies.enemies.filter((e) => e.alive),
        this.world.conduits,
        this.getConstructSnapshots()
      );
    }
    this.surfaceRenderer.syncPreview(this.grid, preview);
    this.particles.update(worldDt || realDt * 0.2);

    if (this.started) {
      this.hud.update(
        realDt,
        this.camera,
        this.player,
        this.companions.companions,
        this.companions.command,
        this.currentComboPrompt,
        this.enemies.enemies,
        this.enemies.boss,
        this.constructs,
        this.world,
        getZoneAtZ(this.player.z),
        this.getObjectives(),
        bulletTime,
        preview,
        this.getNearbyInteractionPrompt()
      );
    }

    this.renderer.render(this.scene, this.camera);
  };

  private updateProjectiles(dt: number): void {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.z += p.vz * dt;
      p.mesh.position.set(p.x, p.y, p.z);
      p.mesh.rotation.y += dt * 8;

      let impacted = p.life <= 0;
      const cell = this.grid.getCellAtWorld(p.x, p.z);
      if (cell && cell.isBlocked) impacted = true;

      // Earth Pillar Construct intercepts enemy projectiles & takes durability damage!
      if (!impacted && !p.fromPlayerTeam) {
        const pillar = this.constructs.findBlockingPillar(p.x, p.z, 0.35);
        if (pillar) {
          impacted = true;
          this.constructs.damageConstruct(pillar, 18);
          this.hud.spawnWorldCallout('🛡️ 土柱挡弹!', pillar.x, 2.3, pillar.z, '#d4a373', 0.9);
        }
      }

      if (!impacted && p.fromPlayerTeam) {
        for (const e of this.enemies.enemies) {
          if (e.alive && Math.hypot(e.x - p.x, e.z - p.z) <= e.radius + 0.45) {
            impacted = true;
            break;
          }
        }
      } else if (!impacted && !p.fromPlayerTeam) {
        const distP = Math.hypot(this.player.x - p.x, this.player.z - p.z);
        if (distP <= 1.35 && this.player.perfectDodgeWindow > 0 && !this.player.perfectDodgeUsedThisRoll) {
          if (this.player.triggerPerfectDodge()) this.onPerfectDodge();
        } else if (distP <= 0.75) {
          impacted = true;
        }
      }

      if (impacted) {
        this.scene.remove(p.mesh);
        p.mesh.geometry.dispose();
        (p.mesh.material as THREE.Material).dispose();
        this.projectiles.splice(i, 1);

        this.resolveElementalImpact(
          p.x,
          p.z,
          p.radius,
          p.element,
          p.damage,
          p.toughnessDamage,
          p.fromPlayerTeam,
          p.x - p.vx * 0.2,
          p.z - p.vz * 0.2,
          p.isDebuffBrand
        );
      }
    }
  }
}

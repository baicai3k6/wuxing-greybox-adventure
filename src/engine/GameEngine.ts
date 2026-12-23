import * as THREE from 'three';
import {
  ElementType,
  GameStats,
  ObjectiveItem,
  ReactionEvent,
} from '../types/game';
import { ABILITIES, REACTION_META } from './ElementalRules';
import { SurfaceGrid } from './SurfaceGrid';
import { SurfaceRenderer } from './SurfaceRenderer';
import { ParticleSystem } from './ParticleSystem';
import { AudioEngine } from './AudioEngine';
import { buildGreyboxWorld, getZoneAtZ, GreyboxWorld } from '../world/WorldBuilder';
import { Player } from '../entities/Player';
import { CompanionManager } from '../entities/CompanionManager';
import { EnemyManager } from '../entities/EnemyManager';
import { HUD } from '../ui/HUD';

interface Projectile {
  fromPlayerTeam: boolean;
  element: ElementType;
  x: number;
  y: number;
  z: number;
  vx: number;
  vz: number;
  targetX: number;
  targetZ: number;
  speed: number;
  damage: number;
  radius: number;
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
  private shakeIntensity = 0;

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

    // Cursor aim reticle ring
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
    this.particles = new ParticleSystem();
    this.audio = new AudioEngine();
    this.world = buildGreyboxWorld(this.grid);
    this.player = new Player();
    this.companions = new CompanionManager();
    this.enemies = new EnemyManager();

    this.scene.add(
      this.world.root,
      this.surfaceRenderer.group,
      this.particles.group,
      this.player.rig.root,
      this.companions.group,
      this.enemies.group
    );

    this.companions.spawnCompanions();
    this.enemies.spawnWorldEnemies();

    this.hud = new HUD({
      onStartGuided: () => this.startSession(false),
      onStartSandbox: () => this.startSession(true),
      onSelectMaterial: (el) => {
        if (this.player.selectMaterial(el)) {
          this.audio.unlock();
        }
      },
      onCastForce: (el) => this.tryCastPlayerAbility(el),
      onSquadCommand: (cmd) => {
        this.companions.command = cmd;
        const names = { combo: '协同连招', focus: '集火光标', follow: '跟随保护' };
        this.hud.pushFeed(`小队指令切换为：${names[cmd]}`, '#38bdf8');
      },
      onEatFruit: () => this.handleEatFruit(),
      onLabUnlockAll: () => {
        this.player.unlockAllElements();
        this.world.obelisks.forEach((o) => {
          o.unlocked = true;
          o.crystal.visible = false;
          o.ring.visible = false;
          o.light.intensity = 0;
        });
        this.audio.playChime();
        this.hud.pushFeed('【灰盒调试】已解锁全部五质 + 风雷 7 相！', '#e2a846');
      },
      onLabRecruitAll: () => {
        const added = this.companions.recruitAll(this.player.x, this.player.z);
        this.stats.companionsRecruited = this.companions.getRecruited().length;
        this.audio.playChime();
        this.hud.pushFeed(
          added > 0
            ? `【灰盒调试】已招揽全部 3 位 NPC 队友到身旁！`
            : '3 位 NPC 队友已全部在队中！',
          '#38bdf8'
        );
      },
      onLabToggleDayNight: () => {
        const isDay = this.player.survival.timeOfDay >= 6 && this.player.survival.timeOfDay < 19;
        this.player.survival.timeOfDay = isDay ? 1.5 : 14.0;
        this.hud.pushFeed(
          isDay ? '【灰盒调试】切换至深夜 (01:30 · 4°C)，注意失温与生火！' : '【灰盒调试】切换至正午晴天 (14:00 · 26°C)',
          '#93c5fd'
        );
      },
      onLabRestoreAll: () => {
        this.player.hp = this.player.maxHp;
        this.player.focus = this.player.maxFocus;
        this.player.survival.hunger = 100;
        this.player.survival.bodyTempC = 36.8;
        this.player.survival.roastedFruits += 2;
        this.companions.companions.forEach((c) => {
          c.hp = c.maxHp;
          c.downedTimer = 0;
          c.rig.body.rotation.x = 0;
        });
        this.hud.pushFeed('【灰盒调试】小队生命/体温/饱腹已回满，并补充烤灵果 ×2', '#4ade80');
      },
      onToggleAudio: () => {
        this.audio.setMuted(!this.audio.muted);
        return this.audio.muted;
      },
      onRestart: () => this.resetWorld(false),
      onContinueFreeRoam: () => {
        this.freeRoamAfterWin = true;
        this.gameOver = false;
      },
    });

    this.bindInputs(canvas);
    this.surfaceRenderer.sync(this.grid, 0.016);
    this.animate();
  }

  private freshStats(): GameStats {
    return {
      reactionsTriggered: 0,
      quenchExplosions: 0,
      wildfires: 0,
      electroChains: 0,
      kilnPetrifies: 0,
      bellowsFlares: 0,
      enemiesDefeated: 0,
      companionsRecruited: 0,
      fruitsRoasted: 0,
      elapsedSeconds: 0,
    };
  }

  private startSession(sandbox: boolean): void {
    this.audio.unlock();
    this.started = true;
    this.gameOver = false;
    this.freeRoamAfterWin = false;
    if (sandbox) {
      this.player.unlockAllElements();
      this.world.obelisks.forEach((o) => {
        o.unlocked = true;
        o.crystal.visible = false;
        o.ring.visible = false;
        o.light.intensity = 0;
      });
      this.companions.recruitAll(this.player.x, this.player.z);
      this.stats.companionsRecruited = this.companions.getRecruited().length;
      this.hud.pushFeed('沙盒速测模式启动：全 7 相已解锁 + 3 名元素队友已入队！', '#38bdf8');
    } else {
      this.hud.pushFeed('营地求生开始：先用「火(2)」点燃营火，按 F 觉醒「水」并招揽青霖！', '#e2a846');
    }
  }

  private resetWorld(sandbox: boolean): void {
    // Rebuild clean scene world
    this.scene.remove(this.world.root);
    this.projectiles.forEach((p) => this.scene.remove(p.mesh));
    this.projectiles = [];

    this.grid = new SurfaceGrid(80, 96, 1.0);
    this.world = buildGreyboxWorld(this.grid);
    this.scene.add(this.world.root);

    this.player.unlockedElements = new Set<ElementType>(['wood', 'fire']);
    this.player.selectMaterial('wood');
    this.player.resetTo(0, 36, true);
    this.player.survival = {
      bodyTempC: 36.6,
      ambientTempC: 22.0,
      hunger: 88,
      rawFruits: 1,
      roastedFruits: 0,
      timeOfDay: 15.5,
      nearCampfire: false,
    };

    this.companions.spawnCompanions();
    this.enemies.spawnWorldEnemies();
    this.stats = this.freshStats();
    this.gameOver = false;
    this.freeRoamAfterWin = false;
    this.startSession(sandbox);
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
      if (code === 'Digit1') this.player.selectMaterial('wood');
      if (code === 'Digit2') this.player.selectMaterial('fire');
      if (code === 'Digit3') this.player.selectMaterial('water');
      if (code === 'Digit4') this.player.selectMaterial('earth');
      if (code === 'Digit5') this.player.selectMaterial('metal');

      if (code === 'KeyQ') this.tryCastPlayerAbility('wind');
      if (code === 'KeyE') this.tryCastPlayerAbility('lightning');
      if (code === 'KeyF') this.handleInteract();
      if (code === 'KeyR') this.handleEatFruit();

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
        this.tryCastPlayerAbility(this.player.selectedMaterial);
      } else if (e.button === 2) {
        this.rightMouseHeld = true;
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (e.button === 2) this.rightMouseHeld = false;
    });

    canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    canvas.addEventListener(
      'wheel',
      (e) => {
        if (!this.started || this.paused) return;
        const materials: ElementType[] = ['wood', 'fire', 'water', 'earth', 'metal'].filter((m) =>
          this.player.unlockedElements.has(m as ElementType)
        ) as ElementType[];
        if (materials.length <= 1) return;
        const idx = materials.indexOf(this.player.selectedMaterial);
        const next = (idx + (e.deltaY > 0 ? 1 : -1) + materials.length) % materials.length;
        this.player.selectMaterial(materials[next]);
      },
      { passive: true }
    );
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
      const def = ABILITIES[this.player.selectedMaterial];
      const dx = hit.x - this.player.x;
      const dz = hit.z - this.player.z;
      const dist = Math.hypot(dx, dz);
      if (dist > def.range) {
        hit.x = this.player.x + (dx / dist) * def.range;
        hit.z = this.player.z + (dz / dist) * def.range;
      }
      this.aimPoint.copy(hit);
      this.aimReticle.position.set(hit.x, 0.14, hit.z);
      (this.aimReticle.material as THREE.MeshBasicMaterial).color.setHex(def.color);
    }
  }

  private tryCastPlayerAbility(element: ElementType): void {
    if (!this.player.unlockedElements.has(element)) {
      this.hud.spawnWorldCallout(
        `尚未觉醒「${ABILITIES[element].nameZh}」`,
        this.player.x,
        2.3,
        this.player.z,
        '#f87171',
        1.1
      );
      return;
    }
    if (!this.player.canCast(element)) return;

    this.player.triggerCooldown(element);
    this.audio.playCast(element);

    const def = ABILITIES[element];
    const tx = this.aimPoint.x;
    const tz = this.aimPoint.z;

    if (def.projectileSpeed <= 0) {
      if (element === 'lightning') {
        this.particles.spawnLightningBolt(tx, 9.5, tz, tx, 0.2, tz, 0xfef08a);
      } else if (element === 'wind') {
        this.particles.spawnShockwave(tx, tz, 0x5eead4, def.radius * 1.1);
      } else if (element === 'water') {
        this.particles.burst(tx, 3.8, tz, 0x38bdf8, 22, 3.2, 12, 0.9);
      } else if (element === 'earth') {
        this.particles.burst(tx, 0.4, tz, 0xb08968, 18, 5.2, 12, 1.15);
      }
      this.resolveElementalImpact(tx, tz, def.radius, element, def.baseDamage, true, this.player.x, this.player.z);
    } else {
      this.spawnProjectile(
        true,
        element,
        this.player.x,
        this.player.z,
        tx,
        tz,
        def.projectileSpeed,
        def.baseDamage,
        def.radius
      );
    }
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
    radius: number
  ): void {
    const col = ABILITIES[element].color;
    const mesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(fromPlayerTeam ? 0.3 : 0.28, 0),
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
      x: sx,
      y: 1.05,
      z: sz,
      vx: (dx / dist) * speed,
      vz: (dz / dist) * speed,
      targetX: tx,
      targetZ: tz,
      speed,
      damage,
      radius,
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
    fromPlayerTeam: boolean,
    casterX: number,
    casterZ: number
  ): void {
    const col = ABILITIES[element].color;
    this.particles.burst(x, 0.5, z, col, 16, 5.4, 9.5, 0.95);
    this.particles.spawnShockwave(x, z, col, radius * 0.92);

    // 1. Apply surface & cloud chemistry
    const res = this.grid.applyElement(x, z, radius, element);

    // 2. Process interactive survival / puzzle props!
    this.checkEnvironmentalProps(x, z, radius, element, res.electrifiedCells);

    // 3. Emit reaction events, sound, camera shake & Focus restore
    for (const ev of res.events) {
      this.handleReactionEvent(ev, fromPlayerTeam);
    }

    // Visual lightning arcs jumping along electrified cells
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

    // 4. Direct damage & Wind knockback / Wall-Slam on enemies (or player team if enemy cast)
    if (fromPlayerTeam) {
      for (const e of this.enemies.enemies) {
        if (!e.alive) continue;
        const dist = Math.hypot(e.x - x, e.z - z);
        const hitDirect = dist <= radius + e.radius;
        const hitByConduction =
          element === 'lightning' &&
          res.electrifiedCells.some((c) => {
            const p = this.grid.gridToWorld(c.gx, c.gz);
            return Math.hypot(p.x - e.x, p.z - e.z) <= 1.35 + e.radius;
          });

        if (!hitDirect && !hitByConduction) continue;

        const out = this.enemies.damageEnemy(e, baseDamage, element);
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

        // Wind Knockback + Wall-Slam into Earth Pillars / Metal Stakes!
        if (element === 'wind' && e.alive) {
          const pushDx = e.x - casterX;
          const pushDz = e.z - casterZ;
          const pLen = Math.max(0.1, Math.hypot(pushDx, pushDz));
          const { wallSlammed } = this.enemies.pushEnemy(
            e,
            pushDx / pLen,
            pushDz / pLen,
            3.8,
            this.grid
          );
          if (wallSlammed) {
            const slam = this.enemies.damageEnemy(e, 28, 'earth');
            this.hud.spawnWorldCallout(`💥 撞柱重击 -${slam.dealt}!`, e.x, 2.3, e.z, '#5eead4', 1.15);
            this.shakeIntensity = Math.max(this.shakeIntensity, 0.35);
            if (slam.killed) this.onEnemyKilled(e.nameZh, e.isBoss);
          }
        }

        if (out.reaction) {
          this.stats.reactionsTriggered++;
          this.player.restoreFocus(REACTION_META[out.reaction].focusRestore * 0.6);
          this.hud.spawnWorldCallout(
            REACTION_META[out.reaction].labelZh,
            e.x,
            2.45,
            e.z,
            REACTION_META[out.reaction].cssColor,
            1.1
          );
        }
        if (out.killed) {
          this.onEnemyKilled(e.nameZh, e.isBoss);
        }
      }
    } else {
      // Enemy spell damages player & companions
      if (Math.hypot(this.player.x - x, this.player.z - z) <= radius + 0.5) {
        const resHit = this.player.takeElementalDamage(baseDamage, element);
        if (resHit.dealt > 0) {
          this.hud.spawnWorldCallout(`-${resHit.dealt}`, this.player.x, 2.0, this.player.z, '#f87171', 0.9);
          this.shakeIntensity = Math.max(this.shakeIntensity, 0.25);
        }
      }
      for (const c of this.companions.getRecruited()) {
        if (Math.hypot(c.x - x, c.z - z) <= radius + 0.5) {
          this.companions.damageCompanion(c, Math.round(baseDamage * 0.8));
        }
      }
    }
  }

  private handleReactionEvent(ev: ReactionEvent, fromPlayerTeam: boolean): void {
    this.audio.playReaction(ev.type);
    this.particles.burst(ev.worldX, 0.7, ev.worldZ, ev.color, 22, 6.8, 9, 1.15);
    this.particles.spawnShockwave(ev.worldX, ev.worldZ, ev.color, ev.radius);

    const meta = REACTION_META[ev.type];
    this.hud.spawnWorldCallout(ev.labelZh, ev.worldX, 2.3, ev.worldZ, meta.cssColor, 1.25);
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
      ev.type === 'kiln_petrify'
    ) {
      this.shakeIntensity = Math.max(
        this.shakeIntensity,
        ev.type === 'quench_explosion' ? 0.55 : 0.32
      );

      // Apply AoE reaction bonus damage to enemies inside reaction zone!
      for (const e of this.enemies.enemies) {
        if (!e.alive) continue;
        if (Math.hypot(e.x - ev.worldX, e.z - ev.worldZ) <= ev.radius + e.radius) {
          if (ev.type === 'kiln_petrify') {
            this.enemies.applyStatus(e, 'petrified', 3.4);
          }
          const out = this.enemies.damageEnemy(e, ev.damage);
          if (out.dealt > 0) {
            this.hud.spawnWorldCallout(`-${out.dealt}`, e.x, 2.1, e.z, meta.cssColor, 0.95);
          }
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
    // 1. Light Campfires with Fire or Lightning
    if (element === 'fire' || element === 'lightning') {
      for (const cf of this.world.campfires) {
        if (!cf.lit && Math.hypot(cf.x - x, cf.z - z) <= radius + 1.4) {
          cf.lit = true;
          cf.flame.visible = true;
          cf.light.intensity = 2.6;
          this.audio.playChime();
          this.hud.pushFeed('🔥 营火已点燃！靠近可回升体温、烘干潮湿并自动烤熟灵果！', '#fb923c');
        }
      }
    }

    // 2. Bloom Withered Fruit Trees with Water (水生木!) or shake loose with Wind!
    for (const tr of this.world.fruitTrees) {
      const dist = Math.hypot(tr.x - x, tr.z - z);
      if (element === 'water' && !tr.bloomed && dist <= radius + 1.8) {
        tr.bloomed = true;
        tr.fruitsAvailable = 3;
        (tr.canopy.material as THREE.MeshStandardMaterial).color.setHex(0x2e8b57);
        tr.fruits.visible = true;
        this.audio.playChime();
        this.particles.burst(tr.x, 2.4, tr.z, 0x4ade80, 20, 4.5, 6, 1.0);
        this.hud.pushFeed('🌿 水生木！枯树复苏并结出 3 颗灵果（靠近按 F 或吹风采摘）', '#4ade80');
      } else if (element === 'wind' && tr.bloomed && tr.fruitsAvailable > 0 && dist <= radius + 2.2) {
        this.player.survival.rawFruits += tr.fruitsAvailable;
        const n = tr.fruitsAvailable;
        tr.fruitsAvailable = 0;
        tr.fruits.visible = false;
        tr.regrowTimer = 28;
        this.audio.playChime();
        this.hud.pushFeed(`🍃 御风震落灵果！获得生灵果 ×${n}（靠近营火自动烤熟）`, '#5eead4');
      }
    }

    // 3. Burn Bramble Gate with Fire or Lightning
    if (element === 'fire' || element === 'lightning') {
      for (const br of this.world.brambles) {
        if (br.intact && Math.hypot(br.x - x, br.z - z) <= radius + 3.2) {
          br.intact = false;
          br.mesh.visible = false;
          this.grid.setBlockedRect(br.minX, br.maxX, br.minZ, br.maxZ, false);
          this.audio.playReaction('wildfire');
          this.particles.burst(br.x, 1.0, br.z, 0xff6b2b, 32, 7, 8, 1.3);
          this.hud.pushFeed('🔥 荆棘屏障已焚毁，通往断河藤桥区的道路开启！', '#fb923c');
        }
      }
    }

    // 4. Plug Miasma Vents permanently with Earth!
    if (element === 'earth') {
      for (const v of this.world.miasmaVents) {
        if (!v.plugged && Math.hypot(v.x - x, v.z - z) <= radius + 1.5) {
          v.plugged = true;
          v.plugMesh.visible = true;
          this.audio.playReaction('earth_plug');
          this.hud.pushFeed('🪨 筑土封瘴！毒瘴泉眼已被岩柱永久封堵！', '#d4a373');
        }
      }
    }

    // 5. Energize Ancient Conduits via direct Lightning OR conducted Water/Metal network!
    if (element === 'lightning') {
      let newlyCharged = 0;
      for (const cond of this.world.conduits) {
        const directHit = Math.hypot(cond.x - x, cond.z - z) <= radius + 1.8;
        const netHit = electrifiedCells.some((c) => {
          const p = this.grid.gridToWorld(c.gx, c.gz);
          return Math.hypot(p.x - cond.x, p.z - cond.z) <= 2.3;
        });
        if (directHit || netHit) {
          if (cond.chargeTimer <= 0) newlyCharged++;
          cond.chargeTimer = 16.0;
          this.particles.spawnLightningBolt(cond.x, 0.5, cond.z, cond.x, 2.8, cond.z, 0xfef08a);
        }
      }
      if (newlyCharged > 0 && !this.world.crucibleGate.open) {
        const poweredCount = this.world.conduits.filter((c) => c.chargeTimer > 0).length;
        if (poweredCount === this.world.conduits.length) {
          this.openCrucibleGate();
        } else {
          this.hud.pushFeed(
            `⚡ 已激活 ${poweredCount}/3 座雷脉石柱！用「金桩」或「水」连成导电网一次贯通！`,
            '#fde047'
          );
        }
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
    this.shakeIntensity = 0.45;
    this.hud.pushFeed('⚡ 三座雷脉石柱贯通！五行熔炉测试场封印已开启！', '#fde047');
  }

  private handleInteract(): void {
    // 1. Recruit nearby NPC companion
    for (const c of this.companions.companions) {
      if (!c.recruited && Math.hypot(c.x - this.player.x, c.z - this.player.z) <= 3.4) {
        this.companions.recruit(c);
        this.stats.companionsRecruited = this.companions.getRecruited().length;
        this.audio.playChime();
        this.particles.burst(c.x, 1.2, c.z, 0x38bdf8, 20, 4.5, 6, 1.0);
        this.hud.spawnWorldCallout(`🤝 ${c.nameZh} 加入小队!`, c.x, 2.5, c.z, c.accentCss, 1.5);
        this.hud.pushFeed(`🤝 已招揽队友：${c.nameZh} (${c.titleZh})！`, c.accentCss);
        return;
      }
    }

    // 2. Awaken nearby Elemental Obelisk
    for (const o of this.world.obelisks) {
      if (!o.unlocked && Math.hypot(o.x - this.player.x, o.z - this.player.z) <= 3.6) {
        o.unlocked = true;
        o.crystal.visible = false;
        o.ring.visible = false;
        o.light.intensity = 0;
        this.player.unlockElement(o.element);
        this.audio.playChime();
        const def = ABILITIES[o.element];
        this.particles.burst(o.x, 2.0, o.z, def.color, 28, 6, 7, 1.15);
        this.hud.spawnWorldCallout(`✦ 觉醒「${def.nameZh}」!`, o.x, 3.0, o.z, def.cssColor, 1.6);
        this.hud.pushFeed(`✦ 已觉醒新能力：${def.nameZh} (${def.keyLabel}) — ${def.shortTag}`, def.cssColor);
        return;
      }
    }

    // 3. Harvest fruit from nearby bloomed tree
    for (const tr of this.world.fruitTrees) {
      if (tr.bloomed && tr.fruitsAvailable > 0 && Math.hypot(tr.x - this.player.x, tr.z - this.player.z) <= 3.6) {
        this.player.survival.rawFruits += tr.fruitsAvailable;
        const n = tr.fruitsAvailable;
        tr.fruitsAvailable = 0;
        tr.fruits.visible = false;
        tr.regrowTimer = 28;
        this.audio.playChime();
        this.hud.pushFeed(`🍎 采摘生灵果 ×${n}！站在点燃的营火旁可自动烤熟！`, '#4ade80');
        return;
      }
    }
  }

  private handleEatFruit(): void {
    const res = this.player.eatFruit();
    if (!res.ate) {
      this.hud.pushFeed('背包没有灵果！对枯树浇水(水生木)可催熟采摘。', '#b0aea6');
      return;
    }
    this.audio.playCook();
    const label =
      res.ate === 'roasted'
        ? `🍖 食用烤灵果：+${res.hpGained}生命 +${res.hungerGained}%饱腹 体温回升!`
        : `🍎 食用生灵果：+${res.hpGained}生命 +${res.hungerGained}%饱腹`;
    this.hud.spawnWorldCallout(label.split('：')[0], this.player.x, 2.2, this.player.z, '#fde68a', 1.1);
    this.hud.pushFeed(label, res.ate === 'roasted' ? '#fb923c' : '#4ade80');
  }

  private getNearbyInteractionPrompt(): string | null {
    for (const c of this.companions.companions) {
      if (!c.recruited && Math.hypot(c.x - this.player.x, c.z - this.player.z) <= 3.4) {
        return `按 [F] 招揽队友：${c.nameZh}（${c.titleZh}）`;
      }
    }
    for (const o of this.world.obelisks) {
      if (!o.unlocked && Math.hypot(o.x - this.player.x, o.z - this.player.z) <= 3.6) {
        return `按 [F] 参悟${o.labelZh}`;
      }
    }
    for (const tr of this.world.fruitTrees) {
      if (tr.bloomed && tr.fruitsAvailable > 0 && Math.hypot(tr.x - this.player.x, tr.z - this.player.z) <= 3.6) {
        return `按 [F] 采摘灵果 ×${tr.fruitsAvailable}（靠近营火自动烤熟）`;
      }
    }
    if (this.player.survival.nearCampfire && this.player.survival.rawFruits > 0) {
      return `🔥 营火取暖中 · 正在将生灵果烤熟...`;
    }
    return null;
  }

  private onEnemyKilled(nameZh: string, isBoss: boolean): void {
    this.stats.enemiesDefeated++;
    this.hud.pushFeed(`击败敌人：${nameZh}`, '#f87171');
    if (isBoss && !this.freeRoamAfterWin) {
      this.audio.playChime();
      this.gameOver = true;
      this.hud.showEndScreen(true, this.stats);
    }
  }

  private getObjectives(): ObjectiveItem[] {
    const campLit = this.world.campfires[0].lit;
    const waterUnlocked = this.player.unlockedElements.has('water');
    const brambleCleared = !this.world.brambles[0].intact;
    const metalUnlocked = this.player.unlockedElements.has('metal');
    const squadCount = this.companions.getRecruited().length;
    const gateOpen = this.world.crucibleGate.open;
    const bossDead = Boolean(this.enemies.boss && !this.enemies.boss.alive);

    const items: Array<{ id: string; text: string; completed: boolean }> = [
      { id: 'camp', text: '用「火(2)」点燃营火，按 F 觉醒「水」并浇树采果', completed: campLit && waterUnlocked },
      { id: 'recruit1', text: `沿途招揽 NPC 队友并肩作战 (${squadCount}/3)`, completed: squadCount >= 1 },
      { id: 'bramble', text: '用火烧毁北方荆棘，在断河用「木+水」搭藤桥过河', completed: brambleCleared && this.player.z < 6.5 },
      { id: 'forge', text: '觉醒「土/金/风/雷」，测试赤金淬爆与泥沼窑烧', completed: metalUnlocked && this.player.unlockedElements.has('lightning') },
      { id: 'circuit', text: '用金桩/水路+引雷(E)贯通 3 座雷脉石柱开启熔炉大门', completed: gateOpen },
      { id: 'boss', text: '携队友击败「五行熔炉原型机」BOSS', completed: bossDead },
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
    // Daylight factor: 0 at midnight, 1 at noon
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
      new THREE.Color(0x1f2a3c), // Crisp cold night
      new THREE.Color(0xc8d4dd), // Clean studio daylight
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

    const bulletTime =
      this.started &&
      !this.paused &&
      !this.gameOver &&
      (this.rightMouseHeld || this.spaceHeld) &&
      this.player.focus > 3;

    this.audio.setBulletTime(bulletTime);
    const worldDt = this.started && !this.paused && !this.gameOver ? realDt * (bulletTime ? 0.2 : 1.0) : 0;

    if (this.started && !this.paused && !this.gameOver) {
      this.stats.elapsedSeconds += realDt;
      this.updateAimPoint();

      // Check campfire warmth proximity
      const nearCampfire = this.world.campfires.some(
        (cf) => cf.lit && Math.hypot(cf.x - this.player.x, cf.z - this.player.z) <= 4.5
      );

      // Update Player + Survival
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
        nearCampfire
      );

      if (playerTick.roastedCount > 0) {
        this.stats.fruitsRoasted += playerTick.roastedCount;
        this.audio.playCook();
        this.hud.spawnWorldCallout('🍖 灵果已烤熟!', this.player.x, 2.3, this.player.z, '#fb923c', 1.2);
        this.hud.pushFeed('🔥 营火烤熟了 1 颗灵果！按 R 食用可大幅回血与饱腹。', '#fb923c');
      }

      if (this.player.hp <= 0) {
        this.gameOver = true;
        this.hud.showEndScreen(false, this.stats);
      }

      // Update SurfaceGrid waves & timers
      const { waveEvents } = this.grid.update(worldDt);
      for (const ev of waveEvents) {
        this.handleReactionEvent(ev, true);
      }

      // Update Miasma Vents & Fruit Regrowth & Conduits & Gate Animation
      for (const v of this.world.miasmaVents) {
        if (v.plugged) continue;
        v.emitAccum += worldDt;
        if (v.emitAccum >= 5.5) {
          v.emitAccum = 0;
          this.grid.paintSurfaceCircle(v.x, v.z, 2.7, 'none', 0, 'miasma', 12);
        }
      }
      for (const tr of this.world.fruitTrees) {
        if (tr.regrowTimer > 0) {
          tr.regrowTimer -= worldDt;
          if (tr.regrowTimer <= 0 && tr.bloomed) {
            tr.fruitsAvailable = 3;
            tr.fruits.visible = true;
          }
        }
      }
      for (const o of this.world.obelisks) {
        if (!o.unlocked) {
          o.crystal.rotation.y += realDt * 2.0;
          o.crystal.position.y = 3.25 + Math.sin(now * 0.004) * 0.18;
        }
      }
      for (const cf of this.world.campfires) {
        if (cf.lit) {
          cf.flame.scale.y = 0.85 + Math.sin(now * 0.018) * 0.22;
        }
      }
      for (const cond of this.world.conduits) {
        if (!cond.locked && cond.chargeTimer > 0) {
          cond.chargeTimer = Math.max(0, cond.chargeTimer - worldDt);
        }
        const active = cond.locked || cond.chargeTimer > 0;
        const cMat = cond.crystal.material as THREE.MeshStandardMaterial;
        cMat.emissive.setHex(active ? 0xfacc15 : 0x000000);
        cMat.emissiveIntensity = active ? 1.2 : 0;
        cond.light.intensity = active ? 2.4 : 0;
        cond.crystal.rotation.y += realDt * (active ? 4.5 : 0.8);
      }
      if (this.world.crucibleGate.open && this.world.crucibleGate.openProgress < 1) {
        this.world.crucibleGate.openProgress = Math.min(
          1,
          this.world.crucibleGate.openProgress + worldDt * 1.2
        );
        this.world.crucibleGate.barrier.position.y = -this.world.crucibleGate.openProgress * 4.5;
      }

      // Update Recruitable NPC Companions AI!
      this.companions.update(
        worldDt,
        this.player.x,
        this.player.z,
        this.player.hp / this.player.maxHp,
        this.aimPoint.x,
        this.aimPoint.z,
        this.enemies.enemies,
        this.grid,
        (req) => {
          const def = ABILITIES[req.element];
          if (req.callout) {
            this.hud.spawnWorldCallout(
              `${req.companionName}: ${req.callout}`,
              req.x,
              2.35,
              req.z,
              def.cssColor,
              1.15
            );
          }
          if (def.projectileSpeed <= 0) {
            if (req.element === 'lightning') {
              this.particles.spawnLightningBolt(req.x, 1.4, req.z, req.targetX, 0.4, req.targetZ, 0xfef08a);
            }
            this.resolveElementalImpact(
              req.targetX,
              req.targetZ,
              req.radius,
              req.element,
              req.damage,
              true,
              req.x,
              req.z
            );
          } else {
            this.spawnProjectile(
              true,
              req.element,
              req.x,
              req.z,
              req.targetX,
              req.targetZ,
              def.projectileSpeed,
              req.damage,
              req.radius
            );
          }
        },
        (amount, comp) => {
          this.player.heal(amount);
          this.particles.burst(this.player.x, 1.0, this.player.z, 0x38bdf8, 16, 4, 5, 0.9);
          this.hud.spawnWorldCallout(
            `${comp.nameZh}: 甘霖疗伤 +${amount}`,
            this.player.x,
            2.4,
            this.player.z,
            '#38bdf8',
            1.25
          );
        }
      );

      // Build squad target list so enemies can aggro front-line companions too!
      const squadTargets: Array<{ id: string; x: number; z: number; isPlayer: boolean }> = [
        { id: 'player', x: this.player.x, z: this.player.z, isPlayer: true },
        ...this.companions
          .getRecruited()
          .filter((c) => c.downedTimer <= 0)
          .map((c) => ({ id: c.id, x: c.x, z: c.z, isPlayer: false })),
      ];

      // Update Enemies & Boss
      const { killedByDoT } = this.enemies.update(
        worldDt,
        squadTargets,
        this.grid,
        (req) => {
          this.spawnProjectile(
            false,
            req.element,
            req.x,
            req.z,
            req.targetX,
            req.targetZ,
            req.speed,
            req.damage,
            req.radius
          );
        },
        (surf) => {
          this.grid.applyElement(surf.x, surf.z, surf.radius, surf.element);
        },
        (targetId, dmg, el) => {
          if (targetId === 'player') {
            const hit = this.player.takeElementalDamage(dmg, el);
            if (hit.dealt > 0) {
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
          this.hud.pushFeed(`⚠️ 五行熔炉原型机进入 PHASE ${phase}！场地元素剧变！`, '#fb923c');
        }
      );

      for (const dead of killedByDoT) {
        this.onEnemyKilled(dead.nameZh, dead.isBoss);
      }

      // Update Projectiles
      this.updateProjectiles(worldDt);

      // Update Day/Night lighting
      this.updateDayNightLighting();
    }

    // Smooth camera follow + micro shake
    if (this.shakeIntensity > 0) {
      this.shakeIntensity = Math.max(0, this.shakeIntensity - realDt * 2.2);
    }
    const sx = (Math.random() - 0.5) * this.shakeIntensity;
    const sz = (Math.random() - 0.5) * this.shakeIntensity;
    const targetCamX = this.player.x + sx;
    const targetCamY = bulletTime ? 18.8 : 20.5;
    const targetCamZ = this.player.z + 15.5 + sz;

    this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, targetCamX, Math.min(1, realDt * 8));
    this.camera.position.y = THREE.MathUtils.lerp(this.camera.position.y, targetCamY, Math.min(1, realDt * 6));
    this.camera.position.z = THREE.MathUtils.lerp(this.camera.position.z, targetCamZ, Math.min(1, realDt * 8));
    this.camera.lookAt(this.player.x, 0.4, this.player.z - 1.5);

    // Sync 3D Surfaces, Bullet-Time Preview & Particles
    this.surfaceRenderer.sync(this.grid, worldDt || realDt * 0.25);
    let preview = null;
    if (bulletTime) {
      const el = this.player.selectedMaterial;
      const def = ABILITIES[el];
      preview = this.grid.previewElement(
        this.aimPoint.x,
        this.aimPoint.z,
        def.radius,
        el,
        this.enemies.enemies.filter((e) => e.alive),
        this.world.conduits
      );
    }
    this.surfaceRenderer.syncPreview(this.grid, preview);
    this.particles.update(worldDt || realDt * 0.2);

    // Update HUD
    if (this.started) {
      this.hud.update(
        realDt,
        this.camera,
        this.player,
        this.companions.companions,
        this.companions.command,
        this.enemies.enemies,
        this.enemies.boss,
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
      if (cell && (cell.isBlocked || (!p.fromPlayerTeam && cell.surface === 'earth_pillar'))) {
        // Player-raised Earth Pillars physically block enemy projectiles!
        impacted = true;
      }

      if (!impacted && p.fromPlayerTeam) {
        for (const e of this.enemies.enemies) {
          if (e.alive && Math.hypot(e.x - p.x, e.z - p.z) <= e.radius + 0.45) {
            impacted = true;
            break;
          }
        }
      } else if (!impacted && !p.fromPlayerTeam) {
        if (Math.hypot(this.player.x - p.x, this.player.z - p.z) <= 0.75) {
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
          p.fromPlayerTeam,
          p.x - p.vx * 0.2,
          p.z - p.vz * 0.2
        );
      }
    }
  }
}

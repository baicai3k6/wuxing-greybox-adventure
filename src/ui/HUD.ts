import * as THREE from 'three';
import {
  ChainPreviewResult,
  ElementType,
  GameStats,
  ObjectiveItem,
  SquadCommand,
  StatusType,
} from '../types/game';
import { ABILITIES, ABILITY_ORDER } from '../engine/ElementalRules';
import { Player } from '../entities/Player';
import { CompanionActor } from '../entities/CompanionManager';
import { EnemyActor } from '../entities/EnemyManager';
import { GreyboxWorld } from '../world/WorldBuilder';

interface FloatingCallout {
  el: HTMLDivElement;
  worldX: number;
  worldY: number;
  worldZ: number;
  life: number;
  maxLife: number;
}

export interface HUDCallbacks {
  onStartGuided: () => void;
  onStartSandbox: () => void;
  onSelectMaterial: (el: ElementType) => void;
  onCastForce: (el: 'wind' | 'lightning') => void;
  onSquadCommand: (cmd: SquadCommand) => void;
  onEatFruit: () => void;
  onLabUnlockAll: () => void;
  onLabRecruitAll: () => void;
  onLabToggleDayNight: () => void;
  onLabRestoreAll: () => void;
  onToggleAudio: () => boolean;
  onRestart: () => void;
  onContinueFreeRoam: () => void;
}

const STATUS_LABELS: Record<StatusType, { label: string; color: string }> = {
  wet: { label: '💧 潮湿', color: '#38bdf8' },
  burning: { label: '🔥 灼烧', color: '#fb923c' },
  entangled: { label: '🌿 缠绕', color: '#4ade80' },
  mudded: { label: '🟤 泥沼', color: '#d97706' },
  petrified: { label: '🧱 陶化石封', color: '#f59e0b' },
  stunned: { label: '⚡ 感电麻痹', color: '#fde047' },
  scorched: { label: '♨️ 赤热灼伤', color: '#f87171' },
};

export class HUD {
  private hudEl = document.getElementById('hud')!;
  private titleEl = document.getElementById('title-screen')!;
  private codexEl = document.getElementById('codex-modal')!;
  private endEl = document.getElementById('end-screen')!;
  private vignetteEl = document.getElementById('bullet-time-vignette')!;
  private worldOverlayEl = document.getElementById('world-overlay')!;

  private zoneSubtitleEl = document.getElementById('zone-subtitle')!;
  private zoneNameEl = document.getElementById('zone-name')!;
  private clockEl = document.getElementById('clock-display')!;

  private hpBarEl = document.getElementById('hp-bar')!;
  private hpTextEl = document.getElementById('hp-text')!;
  private focusBarEl = document.getElementById('focus-bar')!;
  private focusTextEl = document.getElementById('focus-text')!;
  private hungerBarEl = document.getElementById('hunger-bar')!;
  private hungerTextEl = document.getElementById('hunger-text')!;
  private tempBadgeEl = document.getElementById('temp-badge')!;
  private rawFruitEl = document.getElementById('raw-fruit-count')!;
  private roastedFruitEl = document.getElementById('roasted-fruit-count')!;
  private playerStatusesEl = document.getElementById('player-statuses')!;

  private squadCountEl = document.getElementById('squad-count')!;
  private squadListEl = document.getElementById('squad-list')!;
  private cmdBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('.cmd-btn'));

  private bossBarContainer = document.getElementById('boss-bar-container')!;
  private bossNameEl = document.getElementById('boss-name')!;
  private bossPhaseEl = document.getElementById('boss-phase')!;
  private bossHpFillEl = document.getElementById('boss-hp-fill')!;

  private tacticalBannerEl = document.getElementById('tactical-banner')!;
  private tacticalPreviewEl = document.getElementById('tactical-preview-text')!;

  private objectiveListEl = document.getElementById('objective-list')!;
  private reactionFeedEl = document.getElementById('reaction-feed')!;
  private promptEl = document.getElementById('interaction-prompt')!;

  private materialHotbarEl = document.getElementById('material-hotbar')!;
  private forceHotbarEl = document.getElementById('force-hotbar')!;
  private minimapCtx = (document.getElementById('minimap-canvas') as HTMLCanvasElement).getContext(
    '2d'
  )!;
  private audioBtn = document.getElementById('btn-audio')!;

  private slotEls = new Map<ElementType, { btn: HTMLButtonElement; cdMask: HTMLDivElement }>();
  private callouts: FloatingCallout[] = [];
  private staticTagsEl: HTMLDivElement;
  private projVec = new THREE.Vector3();

  constructor(private callbacks: HUDCallbacks) {
    this.staticTagsEl = document.createElement('div');
    this.worldOverlayEl.appendChild(this.staticTagsEl);

    this.buildHotbars();
    this.bindEvents();
  }

  private buildHotbars(): void {
    this.materialHotbarEl.innerHTML = '';
    this.forceHotbarEl.innerHTML = '';

    for (const el of ABILITY_ORDER) {
      const def = ABILITIES[el];
      const btn = document.createElement('button');
      btn.className = 'spell-slot';
      btn.title = `${def.nameZh} (${def.keyLabel}) — ${def.description}`;
      btn.innerHTML = `
        <span class="spell-key">${def.keyLabel}</span>
        <span class="spell-dot" style="background:${def.cssColor}"></span>
        <span class="spell-name">${def.nameZh.split(' ')[0]}</span>
      `;
      const cdMask = document.createElement('div');
      cdMask.className = 'spell-cd-mask hidden';
      btn.appendChild(cdMask);

      btn.addEventListener('click', () => {
        if (def.category === 'material') {
          this.callbacks.onSelectMaterial(el);
        } else {
          this.callbacks.onCastForce(el as 'wind' | 'lightning');
        }
      });

      this.slotEls.set(el, { btn, cdMask });
      if (def.category === 'material') {
        this.materialHotbarEl.appendChild(btn);
      } else {
        this.forceHotbarEl.appendChild(btn);
      }
    }
  }

  private bindEvents(): void {
    document.getElementById('btn-start-guided')!.addEventListener('click', () => {
      this.titleEl.classList.add('hidden');
      this.hudEl.classList.remove('hidden');
      this.callbacks.onStartGuided();
    });
    document.getElementById('btn-start-sandbox')!.addEventListener('click', () => {
      this.titleEl.classList.add('hidden');
      this.hudEl.classList.remove('hidden');
      this.callbacks.onStartSandbox();
    });
    document.getElementById('btn-open-codex-title')!.addEventListener('click', () => {
      this.toggleCodex(true);
    });
    document.getElementById('btn-codex')!.addEventListener('click', () => this.toggleCodex());
    document.getElementById('btn-close-codex')!.addEventListener('click', () => {
      this.toggleCodex(false);
    });
    document.getElementById('btn-eat-fruit')!.addEventListener('click', () => {
      this.callbacks.onEatFruit();
    });
    document.getElementById('btn-lab-unlock')!.addEventListener('click', () => {
      this.callbacks.onLabUnlockAll();
    });
    document.getElementById('btn-lab-squad')!.addEventListener('click', () => {
      this.callbacks.onLabRecruitAll();
    });
    document.getElementById('btn-lab-time')!.addEventListener('click', () => {
      this.callbacks.onLabToggleDayNight();
    });
    document.getElementById('btn-lab-heal')!.addEventListener('click', () => {
      this.callbacks.onLabRestoreAll();
    });
    this.audioBtn.addEventListener('click', () => {
      const muted = this.callbacks.onToggleAudio();
      this.audioBtn.textContent = muted ? '音效关' : '音效开';
    });

    this.cmdBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cmd = btn.dataset.cmd as SquadCommand;
        this.callbacks.onSquadCommand(cmd);
      });
    });

    document.getElementById('btn-end-primary')!.addEventListener('click', () => {
      this.endEl.classList.add('hidden');
      this.callbacks.onRestart();
    });
    document.getElementById('btn-end-secondary')!.addEventListener('click', () => {
      this.endEl.classList.add('hidden');
      this.callbacks.onContinueFreeRoam();
    });
  }

  public toggleCodex(force?: boolean): boolean {
    const show = force ?? this.codexEl.classList.contains('hidden');
    this.codexEl.classList.toggle('hidden', !show);
    return show;
  }

  public isCodexOpen(): boolean {
    return !this.codexEl.classList.contains('hidden');
  }

  public isTitleOpen(): boolean {
    return !this.titleEl.classList.contains('hidden');
  }

  public pushFeed(text: string, borderColor = '#e2a846'): void {
    const div = document.createElement('div');
    div.className = 'feed-entry';
    div.style.borderLeftColor = borderColor;
    div.textContent = text;
    this.reactionFeedEl.appendChild(div);
    while (this.reactionFeedEl.children.length > 5) {
      this.reactionFeedEl.removeChild(this.reactionFeedEl.firstChild!);
    }
    setTimeout(() => {
      div.remove();
    }, 5200);
  }

  public spawnWorldCallout(
    text: string,
    x: number,
    y: number,
    z: number,
    colorCss = '#fef08a',
    duration = 1.15
  ): void {
    const el = document.createElement('div');
    el.className = 'float-callout';
    el.style.color = colorCss;
    el.textContent = text;
    this.worldOverlayEl.appendChild(el);
    this.callouts.push({ el, worldX: x, worldY: y, worldZ: z, life: duration, maxLife: duration });
  }

  public showEndScreen(victory: boolean, stats: GameStats): void {
    document.getElementById('end-kicker')!.textContent = victory
      ? 'GREYBOX VERTICAL SLICE CLEARED'
      : 'SURVIVOR DOWN';
    document.getElementById('end-title')!.textContent = victory
      ? '五行熔炉原型机已击破！'
      : '生存失败 · 倒在试炼场中';
    document.getElementById('end-desc')!.textContent = victory
      ? '恭喜完成整套五行×风雷灰盒验证！你可以留在场地里继续自由测试各种连招和队友配合，或重新开一局体验。'
      : '注意利用篝火维持体温、吃烤灵果补血，并让队友帮你触发元素连锁！';

    const statsEl = document.getElementById('end-stats')!;
    statsEl.innerHTML = `
      <div class="stat-box"><span class="stat-num">${stats.reactionsTriggered}</span><span class="stat-label">元素反应总计</span></div>
      <div class="stat-box"><span class="stat-num">${stats.quenchExplosions}</span><span class="stat-label">骤冷淬火爆破</span></div>
      <div class="stat-box"><span class="stat-num">${stats.electroChains}</span><span class="stat-label">立体雷网连锁</span></div>
      <div class="stat-box"><span class="stat-num">${stats.companionsRecruited}/3</span><span class="stat-label">招揽队友数</span></div>
      <div class="stat-box"><span class="stat-num">${stats.fruitsRoasted}</span><span class="stat-label">篝火烤熟灵果</span></div>
      <div class="stat-box"><span class="stat-num">${Math.round(stats.elapsedSeconds)}s</span><span class="stat-label">试炼耗时</span></div>
    `;
    this.endEl.classList.remove('hidden');
  }

  public update(
    dt: number,
    camera: THREE.Camera,
    player: Player,
    companions: ReadonlyArray<CompanionActor>,
    squadCommand: SquadCommand,
    enemies: ReadonlyArray<EnemyActor>,
    boss: EnemyActor | null,
    world: GreyboxWorld,
    zoneInfo: { subtitle: string; name: string },
    objectives: ReadonlyArray<ObjectiveItem>,
    bulletTime: boolean,
    preview: ChainPreviewResult | null,
    promptText: string | null
  ): void {
    // Zone & Clock
    this.zoneSubtitleEl.textContent = zoneInfo.subtitle;
    this.zoneNameEl.textContent = zoneInfo.name;

    const hr = Math.floor(player.survival.timeOfDay);
    const min = Math.floor((player.survival.timeOfDay - hr) * 60);
    const dayIcon = hr >= 6 && hr < 19 ? '☀️' : '🌙';
    this.clockEl.textContent = `${dayIcon} ${String(hr).padStart(2, '0')}:${String(min).padStart(2, '0')} · ${Math.round(player.survival.ambientTempC)}°C`;

    // Vitals
    this.hpBarEl.style.width = `${(player.hp / player.maxHp) * 100}%`;
    this.hpTextEl.textContent = `${Math.ceil(player.hp)} / ${player.maxHp}`;
    this.focusBarEl.style.width = `${(player.focus / player.maxFocus) * 100}%`;
    this.focusTextEl.textContent = `${Math.round(player.focus)}%`;
    this.hungerBarEl.style.width = `${player.survival.hunger}%`;
    this.hungerTextEl.textContent = `${Math.round(player.survival.hunger)}%`;

    const bt = player.survival.bodyTempC;
    let tempState = '舒适';
    this.tempBadgeEl.classList.remove('cold', 'hot');
    if (bt < 34.5) {
      tempState = '失温危险!';
      this.tempBadgeEl.classList.add('cold');
    } else if (bt < 35.6) {
      tempState = '偏冷';
      this.tempBadgeEl.classList.add('cold');
    } else if (bt > 39.5) {
      tempState = '过热灼伤!';
      this.tempBadgeEl.classList.add('hot');
    } else if (player.survival.nearCampfire) {
      tempState = '篝火取暖中';
    }
    this.tempBadgeEl.textContent = `体温 ${bt.toFixed(1)}°C · ${tempState}`;
    this.rawFruitEl.textContent = String(player.survival.rawFruits);
    this.roastedFruitEl.textContent = String(player.survival.roastedFruits);

    // Status chips
    this.playerStatusesEl.innerHTML = '';
    player.statuses.forEach((_eff, type) => {
      const chip = document.createElement('span');
      chip.className = 'status-chip';
      chip.style.color = STATUS_LABELS[type].color;
      chip.textContent = STATUS_LABELS[type].label;
      this.playerStatusesEl.appendChild(chip);
    });

    // Squad Roster
    const recruited = companions.filter((c) => c.recruited);
    this.squadCountEl.textContent = String(recruited.length);
    this.cmdBtns.forEach((b) => b.classList.toggle('active', b.dataset.cmd === squadCommand));

    if (recruited.length === 0) {
      this.squadListEl.innerHTML =
        '<div class="squad-empty">尚无队友。走近场内带菱形标记的 NPC 按 <strong>F</strong> 招揽入队！</div>';
    } else {
      this.squadListEl.innerHTML = recruited
        .map((c) => {
          const pct = Math.round((c.hp / c.maxHp) * 100);
          const stateText = c.downedTimer > 0 ? `恢复中 ${Math.ceil(c.downedTimer)}s` : `${c.hp}/${c.maxHp}`;
          return `
            <div class="squad-member">
              <div class="squad-member-top">
                <span style="color:${c.accentCss}">${c.nameZh} · ${c.titleZh.split('·')[0]}</span>
                <span>${stateText}</span>
              </div>
              <div class="bar-track" style="height:5px">
                <div class="bar-fill" style="width:${pct}%;background:${c.accentCss}"></div>
              </div>
            </div>
          `;
        })
        .join('');
    }

    // Bullet-Time Banner & Vignette
    this.vignetteEl.classList.toggle('active', bulletTime);
    this.tacticalBannerEl.classList.toggle('hidden', !bulletTime);
    if (bulletTime) {
      this.tacticalPreviewEl.textContent =
        preview?.summaryText ?? '瞄准地表以预览五行×风雷连锁';
    }

    // Boss Bar
    const showBoss = Boolean(boss && boss.alive && player.z < -25.0);
    this.bossBarContainer.classList.toggle('hidden', !showBoss);
    if (showBoss && boss) {
      this.bossNameEl.textContent = boss.nameZh;
      this.bossPhaseEl.textContent = `PHASE ${boss.phase === 1 ? 'I' : boss.phase === 2 ? 'II' : 'III'}`;
      this.bossHpFillEl.style.width = `${(boss.hp / boss.maxHp) * 100}%`;
    }

    // Hotbar States
    for (const el of ABILITY_ORDER) {
      const slot = this.slotEls.get(el)!;
      const unlocked = player.unlockedElements.has(el);
      slot.btn.classList.toggle('locked', !unlocked);
      slot.btn.classList.toggle(
        'selected',
        ABILITIES[el].category === 'material' && player.selectedMaterial === el
      );
      const cd = player.cooldowns[el];
      if (!unlocked) {
        slot.cdMask.classList.remove('hidden');
        slot.cdMask.textContent = '🔒';
      } else if (cd > 0.05) {
        slot.cdMask.classList.remove('hidden');
        slot.cdMask.textContent = cd.toFixed(1);
      } else {
        slot.cdMask.classList.add('hidden');
      }
    }

    // Objectives
    this.objectiveListEl.innerHTML = objectives
      .map(
        (o) =>
          `<li class="objective-item ${o.completed ? 'done' : o.active ? 'active' : ''}"><span>${
            o.completed ? '✓' : o.active ? '▸' : '·'
          }</span><span>${o.text}</span></li>`
      )
      .join('');

    // Prompt
    if (promptText) {
      this.promptEl.classList.remove('hidden');
      this.promptEl.textContent = promptText;
    } else {
      this.promptEl.classList.add('hidden');
    }

    // World-Space Projected Overlay (NPCs, Obelisks, Enemies, Campfire/Tree hints)
    this.renderWorldOverlay(dt, camera, player, companions, enemies, world);

    // Minimap
    this.renderMinimap(player, companions, enemies, world);
  }

  private renderWorldOverlay(
    dt: number,
    camera: THREE.Camera,
    player: Player,
    companions: ReadonlyArray<CompanionActor>,
    enemies: ReadonlyArray<EnemyActor>,
    world: GreyboxWorld
  ): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const project = (x: number, y: number, z: number): { sx: number; sy: number; ok: boolean } => {
      this.projVec.set(x, y, z).project(camera);
      return {
        sx: (this.projVec.x * 0.5 + 0.5) * w,
        sy: (-this.projVec.y * 0.5 + 0.5) * h,
        ok:
          this.projVec.z >= -1 &&
          this.projVec.z <= 1 &&
          this.projVec.x >= -1.1 &&
          this.projVec.x <= 1.1 &&
          this.projVec.y >= -1.1 &&
          this.projVec.y <= 1.1,
      };
    };

    const htmlParts: string[] = [];

    // Companion Labels
    for (const c of companions) {
      if (Math.hypot(c.x - player.x, c.z - player.z) > 26) continue;
      const p = project(c.x, 2.2, c.z);
      if (!p.ok) continue;
      if (!c.recruited) {
        htmlParts.push(
          `<div class="world-tag npc" style="left:${p.sx}px;top:${p.sy}px">🤝 ${c.nameZh} (${c.titleZh}) · [F]招揽</div>`
        );
      } else {
        const pct = Math.round((c.hp / c.maxHp) * 100);
        htmlParts.push(
          `<div class="world-hp-wrap" style="left:${p.sx}px;top:${p.sy}px"><span class="world-hp-name" style="color:${c.accentCss}">${c.nameZh}</span><div class="world-hp-bar"><div class="world-hp-fill ally" style="width:${pct}%"></div></div></div>`
        );
      }
    }

    // Ununlocked Obelisks
    for (const o of world.obelisks) {
      if (o.unlocked || Math.hypot(o.x - player.x, o.z - player.z) > 26) continue;
      const p = project(o.x, 3.8, o.z);
      if (!p.ok) continue;
      htmlParts.push(
        `<div class="world-tag obelisk" style="left:${p.sx}px;top:${p.sy}px">✦ ${o.labelZh} · [F]</div>`
      );
    }

    // Campfire & Fruit Tree cues
    for (const cf of world.campfires) {
      if (Math.hypot(cf.x - player.x, cf.z - player.z) > 18) continue;
      const p = project(cf.x, 1.7, cf.z);
      if (!p.ok) continue;
      htmlParts.push(
        `<div class="world-tag" style="left:${p.sx}px;top:${p.sy}px">${
          cf.lit ? '🔥 营火（取暖/烘干/自动烤果）' : '🪵 未点燃营火（用火点燃）'
        }</div>`
      );
    }

    for (const tr of world.fruitTrees) {
      if (Math.hypot(tr.x - player.x, tr.z - player.z) > 18) continue;
      const p = project(tr.x, 3.7, tr.z);
      if (!p.ok) continue;
      const txt = tr.bloomed
        ? tr.fruitsAvailable > 0
          ? `🍎 灵果树(${tr.fruitsAvailable}) · [F]采摘或用风吹落`
          : '🌿 灵果已采完（稍后重生）'
        : '🌳 枯萎灵果树（浇水催熟）';
      htmlParts.push(`<div class="world-tag" style="left:${p.sx}px;top:${p.sy}px">${txt}</div>`);
    }

    // Miasma Vents
    for (const v of world.miasmaVents) {
      if (v.plugged || Math.hypot(v.x - player.x, v.z - player.z) > 20) continue;
      const p = project(v.x, 1.8, v.z);
      if (!p.ok) continue;
      htmlParts.push(
        `<div class="world-tag" style="left:${p.sx}px;top:${p.sy}px">☠️ 毒瘴泉眼（风吹散 / 土封堵）</div>`
      );
    }

    // Enemy HP Bars
    for (const e of enemies) {
      if (!e.alive || e.isBoss || Math.hypot(e.x - player.x, e.z - player.z) > 24) continue;
      const p = project(e.x, 2.05, e.z);
      if (!p.ok) continue;
      const pct = Math.round((e.hp / e.maxHp) * 100);
      const statusIcons = Array.from(e.statuses.keys())
        .map((s) => STATUS_LABELS[s].label.slice(0, 2))
        .join('');
      htmlParts.push(
        `<div class="world-hp-wrap" style="left:${p.sx}px;top:${p.sy}px"><span class="world-hp-name">${e.nameZh} ${statusIcons}</span><div class="world-hp-bar"><div class="world-hp-fill" style="width:${pct}%"></div></div></div>`
      );
    }

    this.staticTagsEl.innerHTML = htmlParts.join('');

    // Animate dynamic floating callouts
    for (let i = this.callouts.length - 1; i >= 0; i--) {
      const c = this.callouts[i];
      c.life -= dt;
      if (c.life <= 0) {
        c.el.remove();
        this.callouts.splice(i, 1);
        continue;
      }
      c.worldY += dt * 1.4;
      const p = project(c.worldX, c.worldY, c.worldZ);
      c.el.style.display = p.ok ? 'block' : 'none';
      if (p.ok) {
        c.el.style.left = `${p.sx}px`;
        c.el.style.top = `${p.sy}px`;
        c.el.style.opacity = String(Math.min(1, (c.life / c.maxLife) * 1.5));
      }
    }
  }

  private renderMinimap(
    player: Player,
    companions: ReadonlyArray<CompanionActor>,
    enemies: ReadonlyArray<EnemyActor>,
    world: GreyboxWorld
  ): void {
    const ctx = this.minimapCtx;
    const size = 168;
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = '#1d2026';
    ctx.fillRect(0, 0, size, size);

    const mapX = (wx: number) => ((wx + 26) / 52) * size;
    const mapZ = (wz: number) => ((wz + 45) / 89) * size;

    // Deep chasm river band
    ctx.fillStyle = '#0e7490';
    ctx.fillRect(0, mapZ(7.2), size, mapZ(12.8) - mapZ(7.2));

    // Zone wall lines
    ctx.fillStyle = '#52525b';
    ctx.fillRect(0, mapZ(19.5), size, 3);
    ctx.fillRect(0, mapZ(-3.2), size, 3);
    ctx.fillRect(0, mapZ(-24.2), size, 3);

    // Obelisks
    for (const o of world.obelisks) {
      if (o.unlocked) continue;
      ctx.fillStyle = '#e2a846';
      ctx.beginPath();
      ctx.arc(mapX(o.x), mapZ(o.z), 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Campfires
    for (const cf of world.campfires) {
      ctx.fillStyle = cf.lit ? '#fb923c' : '#78716c';
      ctx.fillRect(mapX(cf.x) - 2.5, mapZ(cf.z) - 2.5, 5, 5);
    }

    // Enemies
    for (const e of enemies) {
      if (!e.alive) continue;
      ctx.fillStyle = e.isBoss ? '#ef4444' : '#f87171';
      ctx.beginPath();
      ctx.arc(mapX(e.x), mapZ(e.z), e.isBoss ? 5 : 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Companions
    for (const c of companions) {
      ctx.fillStyle = c.recruited ? c.accentCss : '#ffffff';
      ctx.beginPath();
      ctx.arc(mapX(c.x), mapZ(c.z), c.recruited ? 3.5 : 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Player
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(mapX(player.x), mapZ(player.z), 4.2, 0, Math.PI * 2);
    ctx.fill();
  }
}

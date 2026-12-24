import * as THREE from 'three';
import {
  BaZiStrength,
  ChainPreviewResult,
  ComboAssistPrompt,
  GameStats,
  MaterialElement,
  ObjectiveItem,
  OffhandArtifactId,
  SquadCommand,
  StatusType,
} from '../types/game';
import { ABILITIES, BAZI_TIERS, OFFHAND_ARTIFACTS } from '../engine/ElementalRules';
import { ConstructManager } from '../engine/ConstructManager';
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

export interface StartConfig {
  mode: 'arena' | 'boss_rush' | 'guided';
  dayMaster: MaterialElement;
  strength: BaZiStrength;
  artifact: OffhandArtifactId;
}

export interface HUDCallbacks {
  onStart: (cfg: StartConfig) => void;
  onChangeBuild: (dayMaster: MaterialElement, strength: BaZiStrength, artifact: OffhandArtifactId) => void;
  onBasicAttack: () => void;
  onUseSlot: (slot: 1 | 2 | 3 | 4) => void;
  onUseOffhand: () => void;
  onTriggerComboFinisher: () => void;
  onSquadCommand: (cmd: SquadCommand) => void;
  onEatFruit: () => void;
  onLabTeleportBoss: () => void;
  onLabSpawnWave: () => void;
  onLabRecruitAll: () => void;
  onLabToggleDayNight: () => void;
  onLabRestoreAll: () => void;
  onRestart: () => void;
  onContinueFreeRoam: () => void;
}

const STATUS_LABELS: Record<StatusType, { label: string; color: string }> = {
  wet: { label: '💧 潮湿', color: '#38bdf8' },
  burning: { label: '🔥 灼烧', color: '#fb923c' },
  entangled: { label: '🌿 木缚', color: '#4ade80' },
  mudded: { label: '🟤 沾泥', color: '#d97706' },
  petrified: { label: '🧱 陶化石封', color: '#f59e0b' },
  stunned: { label: '⚡ 感电麻痹', color: '#fde047' },
  scorched: { label: '♨️ 赤热引信', color: '#f87171' },
  conductive: { label: '⚡ 导金', color: '#facc15' },
};

const CAT_TAG: Record<'damage' | 'field' | 'buff' | 'debuff', string> = {
  damage: '伤',
  field: '场',
  buff: '益',
  debuff: '印',
};

export class HUD {
  private hudEl = document.getElementById('hud')!;
  private titleEl = document.getElementById('title-screen')!;
  private codexEl = document.getElementById('codex-modal')!;
  private endEl = document.getElementById('end-screen')!;
  private vignetteEl = document.getElementById('bullet-time-vignette')!;
  private worldOverlayEl = document.getElementById('world-overlay')!;
  private epiphanyBannerEl = document.getElementById('epiphany-banner')!;
  private epiphanyTitleEl = document.getElementById('epiphany-title')!;

  private zoneSubtitleEl = document.getElementById('zone-subtitle')!;
  private zoneNameEl = document.getElementById('zone-name')!;
  private clockEl = document.getElementById('clock-display')!;
  private baziLineEl = document.getElementById('bazi-identity-line')!;

  private hpBarEl = document.getElementById('hp-bar')!;
  private hpTextEl = document.getElementById('hp-text')!;
  private focusBarEl = document.getElementById('focus-bar')!;
  private focusTextEl = document.getElementById('focus-text')!;
  private hungerBarEl = document.getElementById('hunger-bar')!;
  private hungerTextEl = document.getElementById('hunger-text')!;
  private tempBadgeEl = document.getElementById('temp-badge')!;
  private rawFruitEl = document.getElementById('raw-fruit-count')!;
  private roastedFruitEl = document.getElementById('roasted-fruit-count')!;
  private constructStripEl = document.getElementById('construct-strip')!;
  private playerStatusesEl = document.getElementById('player-statuses')!;

  private squadCountEl = document.getElementById('squad-count')!;
  private squadListEl = document.getElementById('squad-list')!;
  private cmdBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('.cmd-btn'));

  private bossBarContainer = document.getElementById('boss-bar-container')!;
  private bossNameEl = document.getElementById('boss-name')!;
  private bossPhaseEl = document.getElementById('boss-phase')!;
  private bossHpFillEl = document.getElementById('boss-hp-fill')!;
  private bossToughLabelEl = document.getElementById('boss-tough-label')!;
  private bossToughFillEl = document.getElementById('boss-tough-fill')!;
  private bossMechanicAlertEl = document.getElementById('boss-mechanic-alert')!;

  private tacticalBannerEl = document.getElementById('tactical-banner')!;
  private tacticalPreviewEl = document.getElementById('tactical-preview-text')!;

  private objectiveListEl = document.getElementById('objective-list')!;
  private reactionFeedEl = document.getElementById('reaction-feed')!;
  private promptEl = document.getElementById('interaction-prompt')!;

  private basicStepEl = document.getElementById('basic-step-text')!;
  private skillHotbarEl = document.getElementById('skill-hotbar')!;
  private offhandDotEl = document.getElementById('offhand-dot')!;
  private offhandNameEl = document.getElementById('offhand-name')!;
  private offhandCdEl = document.getElementById('offhand-cd')!;
  private comboBtnEl = document.getElementById('slot-combo') as HTMLButtonElement;
  private comboNameEl = document.getElementById('combo-name')!;
  private comboSubEl = document.getElementById('combo-sub')!;
  private comboCdEl = document.getElementById('combo-cd')!;

  private labDayMasterSel = document.getElementById('lab-daymaster') as HTMLSelectElement;
  private labStrengthSel = document.getElementById('lab-strength') as HTMLSelectElement;
  private labArtifactSel = document.getElementById('lab-artifact') as HTMLSelectElement;

  private minimapCtx = (document.getElementById('minimap-canvas') as HTMLCanvasElement).getContext(
    '2d'
  )!;

  private slotEls = new Map<
    1 | 2 | 3 | 4,
    {
      btn: HTMLButtonElement;
      dot: HTMLSpanElement;
      name: HTMLSpanElement;
      cat: HTMLSpanElement;
      cd: HTMLDivElement;
      mastery: HTMLDivElement;
    }
  >();

  private startDayMaster: MaterialElement = 'fire';
  private startStrength: BaZiStrength = 'strong';
  private startArtifact: OffhandArtifactId = 'wind_fan';

  private callouts: FloatingCallout[] = [];
  private staticTagsEl: HTMLDivElement;
  private projVec = new THREE.Vector3();
  private epiphanyHideTimer = 0;

  constructor(private callbacks: HUDCallbacks) {
    this.staticTagsEl = document.createElement('div');
    this.worldOverlayEl.appendChild(this.staticTagsEl);

    this.buildSkillSlots();
    this.bindEvents();
  }

  private buildSkillSlots(): void {
    this.skillHotbarEl.innerHTML = '';
    ([1, 2, 3, 4] as const).forEach((slot) => {
      const btn = document.createElement('button');
      btn.className = 'spell-slot';
      btn.innerHTML = `
        <span class="spell-key">${slot}</span>
        <span class="spell-cat-tag"></span>
        <span class="spell-dot"></span>
        <span class="spell-name"></span>
        <div class="mastery-bar"><div class="mastery-fill"></div></div>
        <div class="spell-cd-mask hidden"></div>
      `;
      btn.addEventListener('click', () => this.callbacks.onUseSlot(slot));
      this.skillHotbarEl.appendChild(btn);

      this.slotEls.set(slot, {
        btn,
        cat: btn.querySelector('.spell-cat-tag') as HTMLSpanElement,
        dot: btn.querySelector('.spell-dot') as HTMLSpanElement,
        name: btn.querySelector('.spell-name') as HTMLSpanElement,
        mastery: btn.querySelector('.mastery-fill') as HTMLDivElement,
        cd: btn.querySelector('.spell-cd-mask') as HTMLDivElement,
      });
    });
  }

  private bindEvents(): void {
    const wirePills = (containerId: string, onPick: (val: string) => void) => {
      const container = document.getElementById(containerId)!;
      const btns = Array.from(container.querySelectorAll<HTMLButtonElement>('.pick-pill'));
      btns.forEach((b) => {
        b.addEventListener('click', () => {
          btns.forEach((x) => x.classList.remove('active'));
          b.classList.add('active');
          onPick(b.dataset.val!);
        });
      });
    };

    wirePills('start-daymaster-pills', (v) => {
      this.startDayMaster = v as MaterialElement;
    });
    wirePills('start-strength-pills', (v) => {
      this.startStrength = v as BaZiStrength;
      const t = BAZI_TIERS[this.startStrength];
      document.getElementById('start-strength-hint')!.textContent = `${t.nameZh}：${t.shortTag}`;
    });
    wirePills('start-artifact-pills', (v) => {
      this.startArtifact = v as OffhandArtifactId;
    });

    const launch = (mode: 'arena' | 'boss_rush' | 'guided') => {
      this.titleEl.classList.add('hidden');
      this.hudEl.classList.remove('hidden');
      this.labDayMasterSel.value = this.startDayMaster;
      this.labStrengthSel.value = this.startStrength;
      this.labArtifactSel.value = this.startArtifact;
      this.callbacks.onStart({
        mode,
        dayMaster: this.startDayMaster,
        strength: this.startStrength,
        artifact: this.startArtifact,
      });
    };

    document.getElementById('btn-start-arena')!.addEventListener('click', () => launch('arena'));
    document.getElementById('btn-start-boss-rush')!.addEventListener('click', () => launch('boss_rush'));
    document.getElementById('btn-start-guided')!.addEventListener('click', () => launch('guided'));

    const pushBuildChange = () => {
      this.callbacks.onChangeBuild(
        this.labDayMasterSel.value as MaterialElement,
        this.labStrengthSel.value as BaZiStrength,
        this.labArtifactSel.value as OffhandArtifactId
      );
    };
    this.labDayMasterSel.addEventListener('change', pushBuildChange);
    this.labStrengthSel.addEventListener('change', pushBuildChange);
    this.labArtifactSel.addEventListener('change', pushBuildChange);

    document.getElementById('slot-basic')!.addEventListener('click', () => this.callbacks.onBasicAttack());
    document.getElementById('slot-offhand')!.addEventListener('click', () => this.callbacks.onUseOffhand());
    this.comboBtnEl.addEventListener('click', () => this.callbacks.onTriggerComboFinisher());

    document.getElementById('btn-codex')!.addEventListener('click', () => this.toggleCodex());
    document.getElementById('btn-close-codex')!.addEventListener('click', () => this.toggleCodex(false));
    document.getElementById('btn-eat-fruit')!.addEventListener('click', () => this.callbacks.onEatFruit());

    document.getElementById('btn-lab-boss')!.addEventListener('click', () => this.callbacks.onLabTeleportBoss());
    document.getElementById('btn-lab-wave')!.addEventListener('click', () => this.callbacks.onLabSpawnWave());
    document.getElementById('btn-lab-squad')!.addEventListener('click', () => this.callbacks.onLabRecruitAll());
    document.getElementById('btn-lab-time')!.addEventListener('click', () => this.callbacks.onLabToggleDayNight());
    document.getElementById('btn-lab-heal')!.addEventListener('click', () => this.callbacks.onLabRestoreAll());

    this.cmdBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.callbacks.onSquadCommand(btn.dataset.cmd as SquadCommand);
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

  public showEpiphanyBanner(title: string): void {
    this.epiphanyTitleEl.textContent = title;
    this.epiphanyBannerEl.classList.remove('hidden');
    this.epiphanyHideTimer = 2.6;
  }

  public toggleCodex(force?: boolean): boolean {
    const show = force ?? this.codexEl.classList.contains('hidden');
    this.codexEl.classList.toggle('hidden', !show);
    return show;
  }

  public isCodexOpen(): boolean {
    return !this.codexEl.classList.contains('hidden');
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
    setTimeout(() => div.remove(), 5200);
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
      ? 'V0.2 COMBAT PLAYTEST CLEARED'
      : 'COMBATANT DOWN';
    document.getElementById('end-title')!.textContent = victory
      ? '机制型熔炉首领已击破！'
      : '挑战失败 · 倒在试炼场中';
    document.getElementById('end-desc')!.textContent = victory
      ? '手感体验如何？你可以留在场地里随时在右上角切换日主/五档强弱/借势法器继续刷怪测试！'
      : '善用 Shift 极限闪避、按 E 召队友协同淬爆破韧，以及在 Boss 雷暴前摇时立土柱躲避！';

    document.getElementById('end-stats')!.innerHTML = `
      <div class="stat-box"><span class="stat-num">${stats.reactionsTriggered}</span><span class="stat-label">元素反应总计</span></div>
      <div class="stat-box"><span class="stat-num">${stats.comboFinishersUsed}</span><span class="stat-label">E键协同终结</span></div>
      <div class="stat-box"><span class="stat-num">${stats.guardBreaks}</span><span class="stat-label">韧性破防次数</span></div>
      <div class="stat-box"><span class="stat-num">${stats.perfectDodges}</span><span class="stat-label">极限闪避</span></div>
      <div class="stat-box"><span class="stat-num">${stats.epiphaniesUnlocked}</span><span class="stat-label">临阵顿悟招式</span></div>
      <div class="stat-box"><span class="stat-num">${Math.round(stats.elapsedSeconds)}s</span><span class="stat-label">实战耗时</span></div>
    `;
    this.endEl.classList.remove('hidden');
  }

  public update(
    dt: number,
    camera: THREE.Camera,
    player: Player,
    companions: ReadonlyArray<CompanionActor>,
    squadCommand: SquadCommand,
    comboPrompt: ComboAssistPrompt | null,
    enemies: ReadonlyArray<EnemyActor>,
    boss: EnemyActor | null,
    constructs: ConstructManager,
    world: GreyboxWorld,
    zoneInfo: { subtitle: string; name: string },
    objectives: ReadonlyArray<ObjectiveItem>,
    bulletTime: boolean,
    preview: ChainPreviewResult | null,
    promptText: string | null
  ): void {
    if (this.epiphanyHideTimer > 0) {
      this.epiphanyHideTimer -= dt;
      if (this.epiphanyHideTimer <= 0) this.epiphanyBannerEl.classList.add('hidden');
    }

    this.zoneSubtitleEl.textContent = zoneInfo.subtitle;
    this.zoneNameEl.textContent = zoneInfo.name;
    const art = OFFHAND_ARTIFACTS[player.offhandArtifact];
    this.baziLineEl.textContent = `${ABILITIES[player.dayMaster].keyLabel}主 · ${player.tierSpec.nameZh} · ${art.nameZh}`;

    const hr = Math.floor(player.survival.timeOfDay);
    const min = Math.floor((player.survival.timeOfDay - hr) * 60);
    const dayIcon = hr >= 6 && hr < 19 ? '☀️' : '🌙';
    this.clockEl.textContent = `${dayIcon} ${String(hr).padStart(2, '0')}:${String(min).padStart(2, '0')} · ${Math.round(player.survival.ambientTempC)}°C`;

    this.hpBarEl.style.width = `${(player.hp / player.maxHp) * 100}%`;
    this.hpTextEl.textContent = `${Math.ceil(player.hp)}/${player.maxHp}${player.rockShieldHp > 0 ? `+${player.rockShieldHp}` : ''}`;
    this.focusBarEl.style.width = `${(player.focus / player.maxFocus) * 100}%`;
    this.focusTextEl.textContent = `${Math.round(player.focus)}%`;
    this.hungerBarEl.style.width = `${player.survival.hunger}%`;
    this.hungerTextEl.textContent = `${Math.round(player.survival.hunger)}%`;

    const bt = player.survival.bodyTempC;
    let tempState = '舒适';
    this.tempBadgeEl.classList.remove('cold', 'hot');
    if (bt < 34.5) {
      tempState = '失温!';
      this.tempBadgeEl.classList.add('cold');
    } else if (bt < 35.6) {
      tempState = '偏冷';
      this.tempBadgeEl.classList.add('cold');
    } else if (player.survival.nearCampfire) {
      tempState = '取暖中';
    }
    this.tempBadgeEl.textContent = `体温 ${bt.toFixed(1)}°C·${tempState}`;
    this.rawFruitEl.textContent = String(player.survival.rawFruits);
    this.roastedFruitEl.textContent = String(player.survival.roastedFruits);

    // Construct Caps & Active Aura
    const stakes = constructs.getCount('metal_stake');
    const pillars = constructs.getCount('earth_pillar');
    const auraTxt = player.activeAura
      ? `${ABILITIES[player.activeAura.element].keyLabel}光环 ${Math.ceil(player.activeAura.remaining)}s`
      : '无光环';
    this.constructStripEl.innerHTML = `<span>金桩 ${stakes}/4</span><span>土柱 ${pillars}/2</span><span style="color:#fde68a">${auraTxt}</span>`;

    // Status chips
    this.playerStatusesEl.innerHTML = '';
    player.statuses.forEach((_eff, type) => {
      const chip = document.createElement('span');
      chip.className = 'status-chip';
      chip.style.color = STATUS_LABELS[type].color;
      chip.textContent = STATUS_LABELS[type].label;
      this.playerStatusesEl.appendChild(chip);
    });

    // Squad Roster (highlights companion currently primed for [E] Combo Finisher!)
    const recruited = companions.filter((c) => c.recruited);
    this.squadCountEl.textContent = String(recruited.length);
    this.cmdBtns.forEach((b) => b.classList.toggle('active', b.dataset.cmd === squadCommand));

    if (recruited.length === 0) {
      this.squadListEl.innerHTML =
        '<div class="squad-empty">尚无队友。走近 NPC 按 <strong>F</strong> 招揽，或点右上角「招满3队友」！</div>';
    } else {
      this.squadListEl.innerHTML = recruited
        .map((c) => {
          const pct = Math.round((c.hp / c.maxHp) * 100);
          const isAssistReady = comboPrompt?.companionId === c.id;
          const stateText =
            c.downedTimer > 0
              ? `恢复 ${Math.ceil(c.downedTimer)}s`
              : isAssistReady
              ? '✨ [E]可协同!'
              : `${c.hp}/${c.maxHp}`;
          return `
            <div class="squad-member ${isAssistReady ? 'ready-assist' : ''}">
              <div class="squad-member-top">
                <span style="color:${c.accentCss}">${c.nameZh} · ${c.baziTag}</span>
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

    // Bullet-Time Banner
    this.vignetteEl.classList.toggle('active', bulletTime);
    this.tacticalBannerEl.classList.toggle('hidden', !bulletTime);
    if (bulletTime) {
      this.tacticalPreviewEl.textContent =
        preview?.summaryText ?? '瞄准地表以预览三层场域连锁';
    }

    // Boss HP + Toughness + Signature Mechanic Alert
    const showBoss = Boolean(boss && boss.alive && player.z < -24.5);
    this.bossBarContainer.classList.toggle('hidden', !showBoss);
    if (showBoss && boss) {
      this.bossNameEl.textContent = boss.nameZh;
      this.bossPhaseEl.textContent = `PHASE ${boss.phase === 1 ? 'I' : boss.phase === 2 ? 'II' : 'III'}`;
      this.bossHpFillEl.style.width = `${(boss.hp / boss.maxHp) * 100}%`;
      if (boss.guardBreakTimer > 0) {
        this.bossToughLabelEl.textContent = `破防易伤 ${boss.guardBreakTimer.toFixed(1)}s`;
        this.bossToughFillEl.style.width = `${(boss.guardBreakTimer / 6.5) * 100}%`;
        this.bossToughFillEl.classList.add('broken');
      } else {
        this.bossToughLabelEl.textContent = `韧性霸体 ${Math.ceil(boss.toughness)}/${boss.maxToughness}`;
        this.bossToughFillEl.style.width = `${(boss.toughness / boss.maxToughness) * 100}%`;
        this.bossToughFillEl.classList.remove('broken');
      }

      if (boss.stormChargeTimer > 0) {
        this.bossMechanicAlertEl.classList.remove('hidden');
        this.bossMechanicAlertEl.textContent = `⚡ 全屏雷暴 ${boss.stormChargeTimer.toFixed(1)}s 后降临！立「土柱」躲进土柱绝缘圈！`;
      } else if (boss.overheatActive) {
        this.bossMechanicAlertEl.classList.remove('hidden');
        this.bossMechanicAlertEl.textContent = `🔥 首领进入【高热过载(赤热态)】！泼水或按 [E] 召青霖打逆向淬爆削韧！`;
      } else {
        this.bossMechanicAlertEl.classList.add('hidden');
      }
    }

    // Bottom Hotbar: Basic Attack, 1-4 Day Master Skills, Q Offhand, E Combo Finisher
    this.basicStepEl.textContent =
      player.attackStep === 2 ? '三段·附魔!' : `三段斩(${player.attackStep}/3)`;
    const masterCss = ABILITIES[player.dayMaster].cssColor;

    ([1, 2, 3, 4] as const).forEach((slot) => {
      const spec = player.getSkillBySlot(slot);
      const ui = this.slotEls.get(slot)!;
      const evolved = player.isSlotEvolved(slot);
      ui.btn.classList.toggle('evolved', evolved);
      ui.btn.title = `${evolved ? spec.evolvedNameZh : spec.baseNameZh} — ${
        evolved ? spec.evolvedDesc : spec.description
      }`;
      ui.cat.textContent = CAT_TAG[spec.category];
      ui.dot.style.background = masterCss;
      ui.name.textContent = evolved ? spec.evolvedNameZh : spec.baseNameZh;

      const prog = Math.min(1, player.masteryProgress[spec.category] / player.epiphanyThreshold);
      ui.mastery.style.width = `${evolved ? 100 : Math.round(prog * 100)}%`;

      const cd = player.slotCooldowns[slot];
      if (cd > 0.05) {
        ui.cd.classList.remove('hidden');
        ui.cd.textContent = cd.toFixed(1);
      } else {
        ui.cd.classList.add('hidden');
      }
    });

    // Q Offhand Artifact
    this.offhandDotEl.style.background = ABILITIES[art.element].cssColor;
    this.offhandNameEl.textContent = art.skillNameZh;
    if (player.offhandCooldown > 0.05) {
      this.offhandCdEl.classList.remove('hidden');
      this.offhandCdEl.textContent = player.offhandCooldown.toFixed(1);
    } else {
      this.offhandCdEl.classList.add('hidden');
    }

    // E One-Button Squad Combo Finisher
    const comboReady = Boolean(comboPrompt) && player.comboAssistCooldown <= 0;
    this.comboBtnEl.classList.toggle('ready', comboReady);
    if (comboPrompt) {
      this.comboNameEl.textContent = `${comboPrompt.companionName}·引爆`;
      this.comboSubEl.textContent = comboPrompt.finisherNameZh;
    } else {
      this.comboNameEl.textContent = '待协同';
      this.comboSubEl.textContent = '铺前置相态';
    }
    if (player.comboAssistCooldown > 0.05) {
      this.comboCdEl.classList.remove('hidden');
      this.comboCdEl.textContent = player.comboAssistCooldown.toFixed(1);
    } else {
      this.comboCdEl.classList.add('hidden');
    }

    // Objectives & Prompt
    this.objectiveListEl.innerHTML = objectives
      .map(
        (o) =>
          `<li class="objective-item ${o.completed ? 'done' : o.active ? 'active' : ''}"><span>${
            o.completed ? '✓' : o.active ? '▸' : '·'
          }</span><span>${o.text}</span></li>`
      )
      .join('');

    if (promptText) {
      this.promptEl.classList.remove('hidden');
      this.promptEl.textContent = promptText;
    } else {
      this.promptEl.classList.add('hidden');
    }

    this.renderWorldOverlay(dt, camera, player, companions, enemies, constructs, world);
    this.renderMinimap(player, companions, enemies, constructs, world);
  }

  private renderWorldOverlay(
    dt: number,
    camera: THREE.Camera,
    player: Player,
    companions: ReadonlyArray<CompanionActor>,
    enemies: ReadonlyArray<EnemyActor>,
    constructs: ConstructManager,
    world: GreyboxWorld
  ): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const project = (x: number, y: number, z: number) => {
      this.projVec.set(x, y, z).project(camera);
      return {
        sx: (this.projVec.x * 0.5 + 0.5) * w,
        sy: (-this.projVec.y * 0.5 + 0.5) * h,
        ok:
          this.projVec.z >= -1 &&
          this.projVec.z <= 1 &&
          Math.abs(this.projVec.x) <= 1.1 &&
          Math.abs(this.projVec.y) <= 1.1,
      };
    };

    const htmlParts: string[] = [];

    for (const c of companions) {
      if (Math.hypot(c.x - player.x, c.z - player.z) > 26) continue;
      const p = project(c.x, 2.2, c.z);
      if (!p.ok) continue;
      if (!c.recruited) {
        htmlParts.push(
          `<div class="world-tag npc" style="left:${p.sx}px;top:${p.sy}px">🤝 ${c.nameZh} (${c.baziTag}) · [F]招揽</div>`
        );
      } else {
        const pct = Math.round((c.hp / c.maxHp) * 100);
        htmlParts.push(
          `<div class="world-hp-wrap" style="left:${p.sx}px;top:${p.sy}px"><span class="world-hp-name" style="color:${c.accentCss}">${c.nameZh}</span><div class="world-hp-bar"><div class="world-hp-fill ally" style="width:${pct}%"></div></div></div>`
        );
      }
    }

    // 3D Construct status badges (Red-Hot Stake / Damaged Earth Pillar / Lantern)
    for (const k of constructs.constructs) {
      if (Math.hypot(k.x - player.x, k.z - player.z) > 22) continue;
      if (k.type === 'metal_stake' && k.redHotTimer > 0) {
        const p = project(k.x, 2.2, k.z);
        if (p.ok) {
          htmlParts.push(
            `<div class="world-tag" style="left:${p.sx}px;top:${p.sy}px;border-color:#ff5a1f;color:#fed7aa">♨️ 赤热金桩 (泼水/[E]淬爆!)</div>`
          );
        }
      } else if (k.type === 'earth_pillar') {
        const p = project(k.x, 2.4, k.z);
        if (p.ok) {
          htmlParts.push(
            `<div class="world-tag" style="left:${p.sx}px;top:${p.sy}px;border-color:#d4a373">🪨 土柱 ${Math.ceil(k.hp)}/${k.maxHp} (绝缘区)</div>`
          );
        }
      }
    }

    // Campfire & Fruit Tree cues
    for (const cf of world.campfires) {
      if (Math.hypot(cf.x - player.x, cf.z - player.z) > 16) continue;
      const p = project(cf.x, 1.7, cf.z);
      if (p.ok) {
        htmlParts.push(
          `<div class="world-tag" style="left:${p.sx}px;top:${p.sy}px">${
            cf.lit ? '🔥 营火（取暖/烤果）' : '🪵 营火堆（用火点燃）'
          }</div>`
        );
      }
    }

    // Enemy HP + Toughness Bars
    for (const e of enemies) {
      if (!e.alive || e.isBoss || Math.hypot(e.x - player.x, e.z - player.z) > 25) continue;
      const p = project(e.x, 2.1, e.z);
      if (!p.ok) continue;
      const hpPct = Math.round((e.hp / e.maxHp) * 100);
      const icons = Array.from(e.statuses.keys())
        .map((s) => STATUS_LABELS[s].label.slice(0, 2))
        .join('');
      const toughHtml =
        e.maxToughness > 0
          ? `<div class="world-tough-bar"><div class="world-tough-fill ${e.guardBreakTimer > 0 ? 'broken' : ''}" style="width:${
              e.guardBreakTimer > 0
                ? Math.round((e.guardBreakTimer / 6.5) * 100)
                : Math.round((e.toughness / e.maxToughness) * 100)
            }%"></div></div>`
          : '';
      htmlParts.push(
        `<div class="world-hp-wrap" style="left:${p.sx}px;top:${p.sy}px"><span class="world-hp-name">${e.nameZh} ${icons}</span><div class="world-hp-bar"><div class="world-hp-fill" style="width:${hpPct}%"></div></div>${toughHtml}</div>`
      );
    }

    this.staticTagsEl.innerHTML = htmlParts.join('');

    for (let i = this.callouts.length - 1; i >= 0; i--) {
      const c = this.callouts[i];
      c.life -= dt;
      if (c.life <= 0) {
        c.el.remove();
        this.callouts.splice(i, 1);
        continue;
      }
      c.worldY += dt * 1.5;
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
    constructs: ConstructManager,
    world: GreyboxWorld
  ): void {
    const ctx = this.minimapCtx;
    const size = 160;
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = '#1d2026';
    ctx.fillRect(0, 0, size, size);

    const mapX = (wx: number) => ((wx + 26) / 52) * size;
    const mapZ = (wz: number) => ((wz + 45) / 89) * size;

    ctx.fillStyle = '#0e7490';
    ctx.fillRect(0, mapZ(7.2), size, mapZ(12.8) - mapZ(7.2));

    ctx.fillStyle = '#52525b';
    ctx.fillRect(0, mapZ(19.5), size, 3);
    ctx.fillRect(0, mapZ(-3.2), size, 3);
    ctx.fillRect(0, mapZ(-24.2), size, 3);

    for (const cf of world.campfires) {
      ctx.fillStyle = cf.lit ? '#fb923c' : '#78716c';
      ctx.fillRect(mapX(cf.x) - 2, mapZ(cf.z) - 2, 4, 4);
    }

    for (const k of constructs.constructs) {
      ctx.fillStyle = k.type === 'metal_stake' ? '#eab308' : '#d4a373';
      ctx.fillRect(mapX(k.x) - 2, mapZ(k.z) - 2, 4, 4);
    }

    for (const e of enemies) {
      if (!e.alive) continue;
      ctx.fillStyle = e.isBoss ? '#ef4444' : e.isElite ? '#fb923c' : '#f87171';
      ctx.beginPath();
      ctx.arc(mapX(e.x), mapZ(e.z), e.isBoss ? 5 : e.isElite ? 3.5 : 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const c of companions) {
      ctx.fillStyle = c.recruited ? c.accentCss : '#ffffff';
      ctx.beginPath();
      ctx.arc(mapX(c.x), mapZ(c.z), 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(mapX(player.x), mapZ(player.z), 4.2, 0, Math.PI * 2);
    ctx.fill();
  }
}

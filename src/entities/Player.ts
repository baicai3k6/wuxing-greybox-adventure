import * as THREE from 'three';
import {
  BaZiStrength,
  BaZiTierSpec,
  ElementType,
  MaterialElement,
  OffhandArtifactId,
  SkillCategory,
  SkillSpec,
  StatusEffect,
  StatusType,
  SurvivalState,
} from '../types/game';
import {
  ABILITIES,
  BAZI_TIERS,
  ELEMENT_SKILLS,
  OFFHAND_ARTIFACTS,
  resolveEntityElementalHit,
} from '../engine/ElementalRules';
import { SurfaceGrid } from '../engine/SurfaceGrid';
import { CharacterRig, createGreyboxActorRig } from '../world/MeshFactory';

export interface ActiveBuffAura {
  element: MaterialElement;
  remaining: number;
  strengthMult: number;
}

export interface BasicAttackOutcome {
  step: 1 | 2 | 3;
  damage: number;
  toughnessDamage: number;
  imbuedElement?: MaterialElement;
  range: number;
  arcHalfAngle: number;
}

export class Player {
  public readonly rig: CharacterRig;
  public x = 0;
  public z = 36;
  public vx = 0;
  public vz = 0;
  public facingAngle = Math.PI;

  public hp = 130;
  public maxHp = 130;
  public focus = 100;
  public maxFocus = 100;

  // Plan 1: Single Day Master + 5-Tier BaZi Strength + Off-Hand Borrowed Artifact
  public dayMaster: MaterialElement = 'fire';
  public baziStrength: BaZiStrength = 'strong';
  public offhandArtifact: OffhandArtifactId = 'wind_fan';

  // Mastery / Mid-Combat Epiphany tracking per skill category (1..4)
  public masteryProgress: Record<SkillCategory, number> = {
    damage: 0,
    field: 0,
    buff: 0,
    debuff: 0,
  };
  public evolvedCategories = new Set<SkillCategory>();
  public readonly epiphanyThreshold = 4.0; // Fast-tuned for greybox combat feel!

  public slotCooldowns: Record<1 | 2 | 3 | 4, number> = { 1: 0, 2: 0, 3: 0, 4: 0 };
  public offhandCooldown = 0;
  public comboAssistCooldown = 0;

  // 3-Hit Basic Attack state
  public attackStep: 0 | 1 | 2 | 3 = 0;
  public attackCooldown = 0;
  public attackComboResetTimer = 0;
  public attackSwingTimer = 0;

  // Dodge & Perfect Dodge window
  public dashTimer = 0;
  public dashCooldown = 0;
  public invulnTimer = 0;
  public perfectDodgeWindow = 0;
  public perfectDodgeUsedThisRoll = false;
  public freeBulletTimeTimer = 0;
  public castAnimTimer = 0;
  private dashDirX = 0;
  private dashDirZ = -1;

  // Active long-duration squad buff aura (Buff slot 3)
  public activeAura: ActiveBuffAura | null = null;
  public rockShieldHp = 0;

  public survival: SurvivalState = {
    bodyTempC: 36.6,
    ambientTempC: 22.0,
    hunger: 90,
    rawFruits: 2,
    roastedFruits: 1,
    timeOfDay: 15.5,
    nearCampfire: false,
  };

  public readonly statuses = new Map<StatusType, StatusEffect>();
  private walkPhase = 0;
  private surfaceTickAccum = 0;
  private survivalTickAccum = 0;

  constructor() {
    this.rig = createGreyboxActorRig(0x334155, 0xfb923c, 0xf6d365, 1.0);
    this.rig.root.position.set(this.x, 0, this.z);
    this.setBuild('fire', 'strong', 'wind_fan');
  }

  public get tierSpec(): BaZiTierSpec {
    return BAZI_TIERS[this.baziStrength];
  }

  public get skills(): [SkillSpec, SkillSpec, SkillSpec, SkillSpec] {
    return ELEMENT_SKILLS[this.dayMaster];
  }

  public getSkillBySlot(slot: 1 | 2 | 3 | 4): SkillSpec {
    return this.skills[slot - 1];
  }

  public isSlotEvolved(slot: 1 | 2 | 3 | 4): boolean {
    const cat = this.getSkillBySlot(slot).category;
    return this.evolvedCategories.has(cat);
  }

  public setBuild(
    dayMaster: MaterialElement,
    strength: BaZiStrength,
    artifact: OffhandArtifactId
  ): void {
    const changedMaster = this.dayMaster !== dayMaster;
    this.dayMaster = dayMaster;
    this.baziStrength = strength;
    this.offhandArtifact = artifact;

    if (changedMaster) {
      this.masteryProgress = { damage: 0, field: 0, buff: 0, debuff: 0 };
      this.evolvedCategories.clear();
    }

    const col = ABILITIES[dayMaster].color;
    const mat = this.rig.orb.material as THREE.MeshStandardMaterial;
    mat.color.setHex(col);
    mat.emissive.setHex(col);
    this.rig.light.color.setHex(col);
  }

  public resetTo(x: number, z: number, fullRestore = true): void {
    this.x = x;
    this.z = z;
    this.vx = 0;
    this.vz = 0;
    if (fullRestore) {
      this.hp = this.maxHp;
      this.focus = this.maxFocus;
      this.survival.bodyTempC = 36.8;
      this.survival.hunger = Math.max(75, this.survival.hunger);
    }
    this.statuses.clear();
    this.dashTimer = 0;
    this.invulnTimer = 0.6;
    this.rig.root.position.set(this.x, 0, this.z);
  }

  public canUseSlot(slot: 1 | 2 | 3 | 4): boolean {
    return (
      this.slotCooldowns[slot] <= 0 &&
      !this.statuses.has('stunned') &&
      !this.statuses.has('petrified')
    );
  }

  public triggerSlotCooldown(slot: 1 | 2 | 3 | 4): void {
    const spec = this.getSkillBySlot(slot);
    // Weak/Extreme Weak tiers enjoy snappier Buff/Debuff cooldowns!
    const cdScale =
      spec.category === 'buff' || spec.category === 'debuff'
        ? 1 / Math.max(0.85, this.tierSpec.buffMult)
        : 1.0;
    this.slotCooldowns[slot] = Math.max(0.45, spec.cooldown * cdScale);
    this.castAnimTimer = 0.2;
  }

  public canUseOffhand(): boolean {
    return (
      this.offhandCooldown <= 0 &&
      !this.statuses.has('stunned') &&
      !this.statuses.has('petrified')
    );
  }

  public triggerOffhandCooldown(): void {
    const art = OFFHAND_ARTIFACTS[this.offhandArtifact];
    this.offhandCooldown = art.cooldown / this.tierSpec.artifactEfficiency;
    this.castAnimTimer = 0.2;
  }

  /**
   * Adds comprehension progress weighted by the player's 5-tier BaZi affinity.
   * Returns newly comprehended evolved SkillSpec if a Mid-Combat Epiphany triggers!
   */
  public recordSkillMastery(category: SkillCategory, baseGain = 1.0): SkillSpec | null {
    if (this.evolvedCategories.has(category)) return null;
    const weight = this.tierSpec.epiphanyWeights[category];
    this.masteryProgress[category] += baseGain * weight;
    if (this.masteryProgress[category] >= this.epiphanyThreshold) {
      this.evolvedCategories.add(category);
      const spec = this.skills.find((s) => s.category === category) ?? null;
      return spec;
    }
    return null;
  }

  /**
   * Zero-cost 3-Hit Basic Attack. 3rd hit automatically imbues Day Master element!
   */
  public tryBasicAttack(): BasicAttackOutcome | null {
    if (
      this.attackCooldown > 0 ||
      this.dashTimer > 0 ||
      this.statuses.has('stunned') ||
      this.statuses.has('petrified')
    ) {
      return null;
    }

    const nextStep: 1 | 2 | 3 = this.attackStep === 3 || this.attackStep === 0 ? 1 : ((this.attackStep + 1) as 2 | 3);
    this.attackStep = nextStep;
    this.attackCooldown = nextStep === 3 ? 0.36 : 0.24;
    this.attackComboResetTimer = 1.05;
    this.attackSwingTimer = 0.16;

    const dmgScale = this.tierSpec.damageMult;
    const auraBonus = this.activeAura ? 1.15 : 1.0;

    if (nextStep === 3) {
      return {
        step: 3,
        damage: Math.round(24 * dmgScale * auraBonus),
        toughnessDamage: 12,
        imbuedElement: this.dayMaster,
        range: 3.3,
        arcHalfAngle: 1.25,
      };
    }
    return {
      step: nextStep,
      damage: Math.round((nextStep === 1 ? 14 : 17) * dmgScale * auraBonus),
      toughnessDamage: 5,
      imbuedElement: this.activeAura?.element === 'fire' ? 'fire' : undefined,
      range: 2.8,
      arcHalfAngle: 1.05,
    };
  }

  public tryDash(moveX: number, moveZ: number): boolean {
    if (this.dashCooldown > 0 || this.dashTimer > 0) return false;
    const len = Math.hypot(moveX, moveZ);
    if (len > 0.05) {
      this.dashDirX = moveX / len;
      this.dashDirZ = moveZ / len;
    } else {
      this.dashDirX = Math.sin(this.facingAngle);
      this.dashDirZ = Math.cos(this.facingAngle);
    }
    this.dashTimer = 0.22;
    this.dashCooldown = 0.95;
    this.invulnTimer = 0.34;
    this.perfectDodgeWindow = 0.28;
    this.perfectDodgeUsedThisRoll = false;
    this.survival.hunger = Math.max(0, this.survival.hunger - 0.35);
    return true;
  }

  /**
   * Triggers GDD 7.1 Perfect Dodge when an enemy threat grazes the player mid-roll!
   */
  public triggerPerfectDodge(): boolean {
    if (this.perfectDodgeWindow <= 0 || this.perfectDodgeUsedThisRoll) return false;
    this.perfectDodgeUsedThisRoll = true;
    this.restoreFocus(28);
    this.freeBulletTimeTimer = 0.55;
    return true;
  }

  public activateAura(element: MaterialElement, evolved: boolean): void {
    const mult = this.tierSpec.buffMult * (evolved ? 1.35 : 1.0);
    this.activeAura = {
      element,
      remaining: Math.round(18 * Math.min(1.4, 0.8 + mult * 0.3)),
      strengthMult: mult,
    };
    if (element === 'earth') {
      this.rockShieldHp = Math.round(45 * mult);
    } else if (element === 'water' || element === 'wood') {
      this.heal(Math.round((evolved ? 38 : 20) * mult));
    }
    if (element === 'fire') {
      this.statuses.delete('wet');
      this.survival.bodyTempC = Math.max(36.8, this.survival.bodyTempC);
    } else if (element === 'water') {
      this.statuses.delete('burning');
    }
  }

  public eatFruit(): { ate: 'roasted' | 'raw' | null; hpGained: number; hungerGained: number } {
    if (this.survival.roastedFruits > 0) {
      this.survival.roastedFruits--;
      const hpGained = 45;
      const hungerGained = 35;
      this.heal(hpGained);
      this.survival.hunger = Math.min(100, this.survival.hunger + hungerGained);
      this.survival.bodyTempC = Math.min(37.4, this.survival.bodyTempC + 0.8);
      this.restoreFocus(25);
      return { ate: 'roasted', hpGained, hungerGained };
    }
    if (this.survival.rawFruits > 0) {
      this.survival.rawFruits--;
      const hpGained = 16;
      const hungerGained = 15;
      this.heal(hpGained);
      this.survival.hunger = Math.min(100, this.survival.hunger + hungerGained);
      return { ate: 'raw', hpGained, hungerGained };
    }
    return { ate: null, hpGained: 0, hungerGained: 0 };
  }

  public restoreFocus(amount: number): void {
    this.focus = Math.min(this.maxFocus, this.focus + amount);
  }

  public heal(amount: number): void {
    this.hp = Math.min(this.maxHp, this.hp + amount);
  }

  public applyStatus(type: StatusType, duration: number): void {
    const capped =
      type === 'stunned' || type === 'petrified' ? Math.min(duration, 1.1) : duration;
    const existing = this.statuses.get(type);
    if (existing) existing.remaining = Math.max(existing.remaining, capped);
    else this.statuses.set(type, { type, remaining: capped, tickAccum: 0 });
  }

  public takeElementalDamage(
    baseDamage: number,
    element?: ElementType
  ): { dealt: number; died: boolean; perfectDodged: boolean } {
    if (this.perfectDodgeWindow > 0 && !this.perfectDodgeUsedThisRoll) {
      this.triggerPerfectDodge();
      return { dealt: 0, died: false, perfectDodged: true };
    }
    if (this.invulnTimer > 0 || this.hp <= 0) {
      return { dealt: 0, died: false, perfectDodged: false };
    }

    let mult = 1.0;
    if (element) {
      const res = resolveEntityElementalHit(new Set(this.statuses.keys()), element);
      mult = Math.min(1.45, res.damageMultiplier);
      res.removedStatuses.forEach((s) => this.statuses.delete(s));
      res.appliedStatuses.forEach((s) => this.applyStatus(s.type, s.duration));
    }

    if (this.activeAura?.element === 'water' && element === 'fire') {
      mult *= 0.6;
    }

    let dealt = Math.max(1, Math.round(baseDamage * mult));
    if (this.rockShieldHp > 0) {
      const absorbed = Math.min(this.rockShieldHp, dealt);
      this.rockShieldHp -= absorbed;
      dealt -= absorbed;
    }

    this.hp = Math.max(0, this.hp - dealt);
    this.invulnTimer = 0.28;
    return { dealt, died: this.hp <= 0, perfectDodged: false };
  }

  public update(
    worldDt: number,
    realDt: number,
    moveX: number,
    moveZ: number,
    aimX: number,
    aimZ: number,
    grid: SurfaceGrid,
    bulletTimeActive: boolean,
    nearWarmth: boolean
  ): { envDamage: number; roastedCount: number } {
    const cdDt = bulletTimeActive ? realDt * 0.55 : worldDt;
    ([1, 2, 3, 4] as const).forEach((s) => {
      if (this.slotCooldowns[s] > 0) this.slotCooldowns[s] = Math.max(0, this.slotCooldowns[s] - cdDt);
    });
    if (this.offhandCooldown > 0) this.offhandCooldown = Math.max(0, this.offhandCooldown - cdDt);
    if (this.comboAssistCooldown > 0)
      this.comboAssistCooldown = Math.max(0, this.comboAssistCooldown - cdDt);
    if (this.attackCooldown > 0) this.attackCooldown = Math.max(0, this.attackCooldown - realDt);
    if (this.attackSwingTimer > 0) this.attackSwingTimer = Math.max(0, this.attackSwingTimer - realDt);
    if (this.attackComboResetTimer > 0) {
      this.attackComboResetTimer -= realDt;
      if (this.attackComboResetTimer <= 0) this.attackStep = 0;
    }

    if (this.dashCooldown > 0) this.dashCooldown = Math.max(0, this.dashCooldown - cdDt);
    if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - worldDt);
    if (this.perfectDodgeWindow > 0)
      this.perfectDodgeWindow = Math.max(0, this.perfectDodgeWindow - realDt);
    if (this.freeBulletTimeTimer > 0)
      this.freeBulletTimeTimer = Math.max(0, this.freeBulletTimeTimer - realDt);
    if (this.castAnimTimer > 0) this.castAnimTimer = Math.max(0, this.castAnimTimer - realDt);

    if (this.activeAura) {
      this.activeAura.remaining -= worldDt;
      if (this.activeAura.remaining <= 0) {
        this.activeAura = null;
        this.rockShieldHp = 0;
      }
    }

    // Focus meter (free during Perfect Dodge bullet-time!)
    if (bulletTimeActive && this.freeBulletTimeTimer <= 0) {
      this.focus = Math.max(0, this.focus - 24 * realDt);
    } else {
      const regen = this.survival.hunger > 30 ? 20 : 12;
      this.focus = Math.min(this.maxFocus, this.focus + regen * realDt);
    }

    // Survival thermal & hunger loop
    this.survival.timeOfDay = (this.survival.timeOfDay + worldDt * 0.08) % 24;
    this.survival.nearCampfire = nearWarmth;
    const sunWave = Math.sin(((this.survival.timeOfDay - 8) / 24) * Math.PI * 2);
    this.survival.ambientTempC = 15 + sunWave * 11;
    this.survival.hunger = Math.max(0, this.survival.hunger - worldDt * 0.14);

    const hasWarmAura = this.activeAura?.element === 'fire';
    let targetBody = 36.8;
    if (this.survival.ambientTempC < 12 && !nearWarmth && !hasWarmAura) {
      targetBody -= (12 - this.survival.ambientTempC) * 0.25;
    }
    if (this.statuses.has('wet') && !nearWarmth && !hasWarmAura) {
      targetBody -= 2.2;
    }
    if (nearWarmth || hasWarmAura) {
      targetBody = 37.0;
      this.statuses.delete('wet');
    }

    this.survival.bodyTempC +=
      (targetBody - this.survival.bodyTempC) * Math.min(1, (nearWarmth ? 0.55 : 0.14) * worldDt);

    let roastedCount = 0;
    let envDamage = 0;
    this.survivalTickAccum += worldDt;
    if (this.survivalTickAccum >= 1.5) {
      this.survivalTickAccum = 0;
      if (nearWarmth && this.survival.rawFruits > 0) {
        this.survival.rawFruits--;
        this.survival.roastedFruits++;
        roastedCount++;
      }
      if ((nearWarmth || this.activeAura?.element === 'wood' || this.activeAura?.element === 'water') && this.hp < this.maxHp) {
        this.heal(Math.round(4 * (this.activeAura?.strengthMult ?? 1)));
      }
      if (this.survival.bodyTempC < 34.5) {
        this.hp = Math.max(1, this.hp - 3);
        envDamage += 3;
      }
    }

    // Active status ticks (0.5s GDD tick)
    for (const [type, eff] of this.statuses.entries()) {
      eff.remaining -= worldDt;
      eff.tickAccum += worldDt;
      if (type === 'burning' && eff.tickAccum >= 0.5) {
        eff.tickAccum = 0;
        this.hp = Math.max(0, this.hp - 4);
        envDamage += 4;
      }
      if (eff.remaining <= 0) this.statuses.delete(type);
    }

    // GDD 7.5 Friendly Fire Exemption: Player's own elemental fields do NOT directly damage player,
    // while physical water/overgrowth/miasma still interact realistically!
    const cell = grid.getCellAtWorld(this.x, this.z);
    this.surfaceTickAccum += worldDt;
    if (cell && this.surfaceTickAccum >= 0.5) {
      this.surfaceTickAccum = 0;
      if (cell.surface === 'water') {
        this.statuses.delete('burning');
        this.applyStatus('wet', 4.5);
      } else if (cell.surface === 'overgrown_wood') {
        this.heal(4);
      } else if (cell.cloud === 'miasma' && this.invulnTimer <= 0) {
        this.hp = Math.max(0, this.hp - 5);
        envDamage += 5;
      }
    }

    // Movement
    const moveDt = bulletTimeActive ? realDt * 0.52 : worldDt;
    const locked = this.statuses.has('stunned') || this.statuses.has('petrified');
    let speed = 8.0;
    if (this.activeAura?.element === 'wood') speed *= 1.14;
    if (this.statuses.has('mudded')) speed *= 0.62;
    if (this.survival.bodyTempC < 34.5) speed *= 0.78;

    if (this.dashTimer > 0) {
      this.dashTimer = Math.max(0, this.dashTimer - moveDt);
      this.vx = this.dashDirX * 19.5;
      this.vz = this.dashDirZ * 19.5;
    } else if (!locked) {
      const len = Math.hypot(moveX, moveZ);
      const targetVx = len > 0.05 ? (moveX / len) * speed : 0;
      const targetVz = len > 0.05 ? (moveZ / len) * speed : 0;
      const blend = Math.min(1, 20.0 * moveDt);
      this.vx = THREE.MathUtils.lerp(this.vx, targetVx, blend);
      this.vz = THREE.MathUtils.lerp(this.vz, targetVz, blend);
    } else {
      this.vx *= 0.75;
      this.vz *= 0.75;
    }

    const nextX = this.x + this.vx * moveDt;
    if (grid.isWalkable(nextX, this.z, 0.4)) this.x = nextX;
    else this.vx = 0;

    const nextZ = this.z + this.vz * moveDt;
    if (grid.isWalkable(this.x, nextZ, 0.4)) this.z = nextZ;
    else this.vz = 0;

    const postCell = grid.getCellAtWorld(this.x, this.z);
    if (
      postCell &&
      postCell.isDeepChasm &&
      postCell.surface !== 'overgrown_wood' &&
      postCell.surface !== 'kiln_stone'
    ) {
      this.z = this.z >= 10 ? 13.8 : 6.2;
      this.applyStatus('wet', 6.0);
    }

    const dx = aimX - this.x;
    const dz = aimZ - this.z;
    if (Math.hypot(dx, dz) > 0.15) this.facingAngle = Math.atan2(dx, dz);

    const moveSpd = Math.hypot(this.vx, this.vz);
    if (moveSpd > 0.4) {
      this.walkPhase += moveDt * 12;
      this.rig.body.position.y = Math.abs(Math.sin(this.walkPhase)) * 0.12;
    } else {
      this.rig.body.position.y = THREE.MathUtils.lerp(this.rig.body.position.y, 0, 0.2);
    }

    this.rig.body.rotation.x =
      this.dashTimer > 0 ? 0.55 : this.attackSwingTimer > 0 ? 0.28 : this.castAnimTimer > 0 ? -0.18 : 0;
    this.rig.orb.rotation.y += realDt * 3.4;
    this.rig.orb.rotation.x += realDt * 1.9;
    this.rig.root.position.set(this.x, 0, this.z);
    this.rig.root.rotation.y = this.facingAngle;

    return { envDamage, roastedCount };
  }
}

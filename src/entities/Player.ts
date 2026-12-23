import * as THREE from 'three';
import {
  ElementType,
  StatusEffect,
  StatusType,
  SurvivalState,
} from '../types/game';
import { ABILITIES, resolveEntityElementalHit } from '../engine/ElementalRules';
import { SurfaceGrid } from '../engine/SurfaceGrid';
import { CharacterRig, createGreyboxActorRig } from '../world/MeshFactory';

export class Player {
  public readonly rig: CharacterRig;
  public x = 0;
  public z = 36;
  public vx = 0;
  public vz = 0;
  public facingAngle = Math.PI;

  public hp = 120;
  public maxHp = 120;
  public focus = 100;
  public maxFocus = 100;

  public selectedMaterial: ElementType = 'wood';
  public unlockedElements = new Set<ElementType>(['wood', 'fire']);

  public cooldowns: Record<ElementType, number> = {
    wood: 0,
    fire: 0,
    water: 0,
    earth: 0,
    metal: 0,
    wind: 0,
    lightning: 0,
  };

  public survival: SurvivalState = {
    bodyTempC: 36.6,
    ambientTempC: 22.0,
    hunger: 88,
    rawFruits: 1,
    roastedFruits: 0,
    timeOfDay: 15.5, // Starts mid-afternoon so dusk chill arrives naturally during playtest!
    nearCampfire: false,
  };

  public dashTimer = 0;
  public dashCooldown = 0;
  public invulnTimer = 0;
  public castAnimTimer = 0;
  private dashDirX = 0;
  private dashDirZ = -1;

  public readonly statuses = new Map<StatusType, StatusEffect>();
  private walkPhase = 0;
  private surfaceTickAccum = 0;
  private survivalTickAccum = 0;

  constructor() {
    this.rig = createGreyboxActorRig(0x334155, 0x4ade80, 0xf6d365, 1.0);
    this.rig.root.position.set(this.x, 0, this.z);
    this.selectMaterial('wood');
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
      this.survival.hunger = Math.max(70, this.survival.hunger);
    }
    this.statuses.clear();
    this.dashTimer = 0;
    this.invulnTimer = 0.6;
    this.rig.root.position.set(this.x, 0, this.z);
  }

  public unlockElement(el: ElementType): boolean {
    if (this.unlockedElements.has(el)) return false;
    this.unlockedElements.add(el);
    if (ABILITIES[el].category === 'material') {
      this.selectMaterial(el);
    }
    return true;
  }

  public unlockAllElements(): void {
    (['wood', 'fire', 'water', 'earth', 'metal', 'wind', 'lightning'] as ElementType[]).forEach(
      (e) => this.unlockedElements.add(e)
    );
  }

  public selectMaterial(el: ElementType): boolean {
    if (!this.unlockedElements.has(el)) return false;
    this.selectedMaterial = el;
    const def = ABILITIES[el];
    const mat = this.rig.orb.material as THREE.MeshStandardMaterial;
    mat.color.setHex(def.color);
    mat.emissive.setHex(def.color);
    this.rig.light.color.setHex(def.color);
    return true;
  }

  public canCast(el: ElementType): boolean {
    return (
      this.unlockedElements.has(el) &&
      this.cooldowns[el] <= 0 &&
      !this.statuses.has('stunned') &&
      !this.statuses.has('petrified')
    );
  }

  public triggerCooldown(el: ElementType): void {
    this.cooldowns[el] = ABILITIES[el].cooldown;
    this.castAnimTimer = 0.2;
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
    this.dashCooldown = 1.05;
    this.invulnTimer = 0.34;
    this.survival.hunger = Math.max(0, this.survival.hunger - 0.6);
    return true;
  }

  public eatFruit(): { ate: 'roasted' | 'raw' | null; hpGained: number; hungerGained: number } {
    if (this.survival.roastedFruits > 0) {
      this.survival.roastedFruits--;
      const hpGained = 42;
      const hungerGained = 34;
      this.heal(hpGained);
      this.survival.hunger = Math.min(100, this.survival.hunger + hungerGained);
      this.survival.bodyTempC = Math.min(37.4, this.survival.bodyTempC + 0.8);
      this.restoreFocus(25);
      return { ate: 'roasted', hpGained, hungerGained };
    }
    if (this.survival.rawFruits > 0) {
      this.survival.rawFruits--;
      const hpGained = 14;
      const hungerGained = 14;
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
      type === 'stunned' || type === 'petrified' ? Math.min(duration, 1.2) : duration;
    const existing = this.statuses.get(type);
    if (existing) {
      existing.remaining = Math.max(existing.remaining, capped);
    } else {
      this.statuses.set(type, { type, remaining: capped, tickAccum: 0 });
    }
  }

  public takeElementalDamage(
    baseDamage: number,
    element?: ElementType
  ): { dealt: number; died: boolean } {
    if (this.invulnTimer > 0 || this.hp <= 0) return { dealt: 0, died: false };
    let mult = 1.0;
    if (element) {
      const res = resolveEntityElementalHit(new Set(this.statuses.keys()), element);
      mult = Math.min(1.5, res.damageMultiplier);
      res.removedStatuses.forEach((s) => this.statuses.delete(s));
      res.appliedStatuses.forEach((s) => this.applyStatus(s.type, s.duration));
    }
    const dealt = Math.max(1, Math.round(baseDamage * mult));
    this.hp = Math.max(0, this.hp - dealt);
    this.invulnTimer = 0.28;
    return { dealt, died: this.hp <= 0 };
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
    nearCampfire: boolean
  ): { envDamage: number; roastedCount: number } {
    const cdDt = bulletTimeActive ? realDt * 0.55 : worldDt;
    for (const el of Object.keys(this.cooldowns) as ElementType[]) {
      if (this.cooldowns[el] > 0) this.cooldowns[el] = Math.max(0, this.cooldowns[el] - cdDt);
    }
    if (this.dashCooldown > 0) this.dashCooldown = Math.max(0, this.dashCooldown - cdDt);
    if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - worldDt);
    if (this.castAnimTimer > 0) this.castAnimTimer = Math.max(0, this.castAnimTimer - realDt);

    // Focus bar
    if (bulletTimeActive) {
      this.focus = Math.max(0, this.focus - 25 * realDt);
    } else {
      const hungerBonus = this.survival.hunger > 30 ? 18 : 10;
      this.focus = Math.min(this.maxFocus, this.focus + hungerBonus * realDt);
    }

    // === REALISTIC SURVIVAL SIMULATION ===
    // Day/night cycle: 24 in-game hours every ~4.5 real minutes so dusk/night temperature drops are felt!
    this.survival.timeOfDay = (this.survival.timeOfDay + worldDt * 0.09) % 24;
    this.survival.nearCampfire = nearCampfire;

    // Ambient temp peaks at 14:00 (26°C) and chills at 02:00 (4°C)
    const sunWave = Math.sin(((this.survival.timeOfDay - 8) / 24) * Math.PI * 2);
    this.survival.ambientTempC = 15 + sunWave * 11;

    // Hunger slowly drains
    this.survival.hunger = Math.max(0, this.survival.hunger - worldDt * 0.18);

    // Check cell under player feet for thermal & surface status
    const cell = grid.getCellAtWorld(this.x, this.z);
    const nearHeat =
      nearCampfire ||
      cell?.surface === 'fire' ||
      cell?.surface === 'molten_lava' ||
      cell?.surface === 'red_hot_metal';

    // Target body temp affected by ambient chill, wetness (hypothermia!), and heat sources
    let targetBody = 36.8;
    if (this.survival.ambientTempC < 12 && !nearHeat) {
      targetBody -= (12 - this.survival.ambientTempC) * 0.28;
    }
    if (this.statuses.has('wet') && !nearHeat) {
      targetBody -= 2.4; // Wet clothes rapidly chill you!
    }
    if (nearCampfire) {
      targetBody = 37.1;
      this.statuses.delete('wet'); // Campfire dries you off!
    } else if (cell?.surface === 'fire' || cell?.surface === 'molten_lava') {
      targetBody += 3.6;
    }

    const tempRate = nearCampfire ? 0.55 : 0.16;
    this.survival.bodyTempC += (targetBody - this.survival.bodyTempC) * Math.min(1, tempRate * worldDt);

    // Auto-roast raw fruits when standing warmly beside a lit campfire!
    let roastedCount = 0;
    let envDamage = 0;
    this.survivalTickAccum += worldDt;
    if (this.survivalTickAccum >= 1.5) {
      this.survivalTickAccum = 0;
      if (nearCampfire && this.survival.rawFruits > 0) {
        this.survival.rawFruits--;
        this.survival.roastedFruits++;
        roastedCount++;
      }
      if (nearCampfire && this.hp < this.maxHp && this.survival.hunger > 25) {
        this.heal(4);
      }
      // Hypothermia (<34.5°C) or Heatstroke (>39.5°C) or Starvation (<5) damages HP
      if (this.survival.bodyTempC < 34.5) {
        this.hp = Math.max(1, this.hp - 4);
        envDamage += 4;
      } else if (this.survival.bodyTempC > 39.5) {
        this.hp = Math.max(1, this.hp - 4);
        envDamage += 4;
      }
      if (this.survival.hunger <= 5) {
        this.hp = Math.max(1, this.hp - 3);
        envDamage += 3;
      }
    }

    // Active status ticks
    for (const [type, eff] of this.statuses.entries()) {
      eff.remaining -= worldDt;
      eff.tickAccum += worldDt;
      if (type === 'burning' && eff.tickAccum >= 0.75) {
        eff.tickAccum = 0;
        this.hp = Math.max(0, this.hp - 5);
        envDamage += 5;
      }
      if (eff.remaining <= 0) this.statuses.delete(type);
    }

    // Surface & Cloud effects under feet
    this.surfaceTickAccum += worldDt;
    if (cell && this.surfaceTickAccum >= 0.45) {
      this.surfaceTickAccum = 0;
      if (cell.surface === 'water') {
        this.statuses.delete('burning');
        this.applyStatus('wet', 6.0);
      } else if (cell.surface === 'overgrown_wood') {
        // Water + Wood overgrowth gently heals allies standing on it!
        this.heal(3);
      } else if (cell.surface === 'mud') {
        this.applyStatus('mudded', 3.0);
      } else if (cell.surface === 'fire' || cell.surface === 'molten_lava') {
        if (this.invulnTimer <= 0) {
          this.applyStatus('burning', 3.0);
          this.hp = Math.max(0, this.hp - 5);
          envDamage += 5;
        }
      } else if (cell.surface === 'electrified_water' && this.invulnTimer <= 0) {
        this.hp = Math.max(0, this.hp - 6);
        envDamage += 6;
      }
      if (cell.cloud === 'miasma' && this.invulnTimer <= 0) {
        this.hp = Math.max(0, this.hp - 5);
        envDamage += 5;
      }
    }

    // Movement
    const moveDt = bulletTimeActive ? realDt * 0.48 : worldDt;
    const locked = this.statuses.has('stunned') || this.statuses.has('petrified');
    let speed = 7.6;
    if (this.statuses.has('mudded')) speed *= 0.56;
    if (this.statuses.has('entangled')) speed *= 0.45;
    if (this.survival.bodyTempC < 34.5) speed *= 0.76; // Shivering cold slows movement!
    if (this.survival.hunger < 15) speed *= 0.82;

    if (this.dashTimer > 0) {
      this.dashTimer = Math.max(0, this.dashTimer - moveDt);
      this.vx = this.dashDirX * 18.5;
      this.vz = this.dashDirZ * 18.5;
    } else if (!locked) {
      const len = Math.hypot(moveX, moveZ);
      const targetVx = len > 0.05 ? (moveX / len) * speed : 0;
      const targetVz = len > 0.05 ? (moveZ / len) * speed : 0;
      const blend = Math.min(1, 18.0 * moveDt);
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

    // Safety rescue if vine bridge dissolves under player over chasm
    const postCell = grid.getCellAtWorld(this.x, this.z);
    if (
      postCell &&
      postCell.isDeepChasm &&
      postCell.surface !== 'overgrown_wood' &&
      postCell.surface !== 'kiln_stone'
    ) {
      this.z = this.z >= 10 ? 13.8 : 6.2;
      this.applyStatus('wet', 8.0);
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

    this.rig.body.rotation.x = this.dashTimer > 0 ? 0.52 : this.castAnimTimer > 0 ? -0.18 : 0;
    this.rig.orb.rotation.y += realDt * 3.2;
    this.rig.orb.rotation.x += realDt * 1.8;
    this.rig.root.position.set(this.x, 0, this.z);
    this.rig.root.rotation.y = this.facingAngle;

    return { envDamage, roastedCount };
  }
}

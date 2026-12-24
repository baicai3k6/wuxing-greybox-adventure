import * as THREE from 'three';
import { ConstructType, ElementType } from '../types/game';

export interface ConstructEntity {
  id: number;
  type: ConstructType;
  x: number;
  z: number;
  hp: number;
  maxHp: number;
  duration: number;
  redHotTimer: number;
  electrifiedTimer: number;
  tickAccum: number;
  radius: number;
  effectRadius: number;
  group: THREE.Group;
  bodyMesh: THREE.Mesh;
  ringMesh: THREE.Mesh;
  light: THREE.PointLight;
}

export interface ConstructInteractionResult {
  heatedStakes: ConstructEntity[];
  quenchedStakes: ConstructEntity[];
  electrifiedStakes: ConstructEntity[];
}

const CAPS: Record<ConstructType, number> = {
  metal_stake: 4,
  earth_pillar: 2,
  hearth_lantern: 1,
  spirit_spring: 1,
};

export class ConstructManager {
  public readonly group = new THREE.Group();
  public constructs: ConstructEntity[] = [];
  private nextId = 1;

  public clear(): void {
    for (const c of this.constructs) {
      this.group.remove(c.group);
    }
    this.constructs = [];
  }

  public getCount(type: ConstructType): number {
    return this.constructs.filter((c) => c.type === type).length;
  }

  public getCap(type: ConstructType): number {
    return CAPS[type];
  }

  public spawn(
    type: ConstructType,
    x: number,
    z: number,
    scaleMult = 1.0
  ): ConstructEntity {
    // Enforce GDD 7.1 cap: automatically recycle oldest construct of same type
    const existingOfType = this.constructs.filter((c) => c.type === type);
    if (existingOfType.length >= CAPS[type]) {
      this.removeById(existingOfType[0].id);
    }

    const g = new THREE.Group();
    g.position.set(x, 0, z);

    let bodyMesh: THREE.Mesh;
    let ringMesh: THREE.Mesh;
    let light: THREE.PointLight;
    let maxHp = 100;
    let duration = 26;
    let radius = 0.55;
    let effectRadius = 3.2;

    if (type === 'metal_stake') {
      maxHp = 110;
      duration = 28;
      radius = 0.45;
      effectRadius = 3.8 * Math.min(1.25, scaleMult);

      bodyMesh = new THREE.Mesh(
        new THREE.ConeGeometry(0.32, 1.95, 5),
        new THREE.MeshStandardMaterial({
          color: 0xd4af37,
          roughness: 0.25,
          metalness: 0.78,
          flatShading: true,
        })
      );
      bodyMesh.position.y = 0.96;
      bodyMesh.castShadow = true;
      g.add(bodyMesh);

      const collar = new THREE.Mesh(
        new THREE.TorusGeometry(0.34, 0.06, 5, 8),
        new THREE.MeshStandardMaterial({ color: 0x713f12, metalness: 0.6, roughness: 0.4 })
      );
      collar.rotation.x = Math.PI / 2;
      collar.position.y = 1.25;
      g.add(collar);

      ringMesh = new THREE.Mesh(
        new THREE.RingGeometry(effectRadius - 0.08, effectRadius, 28),
        new THREE.MeshBasicMaterial({
          color: 0xeab308,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.34,
        })
      );
      ringMesh.rotation.x = -Math.PI / 2;
      ringMesh.position.y = 0.06;
      g.add(ringMesh);

      light = new THREE.PointLight(0xff5a1f, 0, 7);
      light.position.y = 1.3;
      g.add(light);
    } else if (type === 'earth_pillar') {
      maxHp = Math.round(150 * scaleMult);
      duration = 26;
      radius = 0.85;
      effectRadius = 2.9 * Math.min(1.25, scaleMult);

      bodyMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.68, 0.86, 2.1, 6),
        new THREE.MeshStandardMaterial({
          color: 0xb08968,
          roughness: 0.92,
          flatShading: true,
        })
      );
      bodyMesh.position.y = 1.05;
      bodyMesh.castShadow = true;
      bodyMesh.receiveShadow = true;
      g.add(bodyMesh);

      // Subtle insulation safe-zone ring so player immediately sees cover radius against Boss Lightning Storm!
      ringMesh = new THREE.Mesh(
        new THREE.RingGeometry(effectRadius - 0.1, effectRadius, 24),
        new THREE.MeshBasicMaterial({
          color: 0xd4a373,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.4,
        })
      );
      ringMesh.rotation.x = -Math.PI / 2;
      ringMesh.position.y = 0.06;
      g.add(ringMesh);

      light = new THREE.PointLight(0xd4a373, 0, 5);
      light.position.y = 1.5;
      g.add(light);
    } else if (type === 'hearth_lantern') {
      maxHp = 80;
      duration = 25;
      radius = 0.4;
      effectRadius = 5.2;

      bodyMesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.45, 0),
        new THREE.MeshStandardMaterial({
          color: 0xffb74d,
          emissive: 0xff6b2b,
          emissiveIntensity: 1.3,
          roughness: 0.25,
          flatShading: true,
        })
      );
      bodyMesh.position.y = 2.05;
      g.add(bodyMesh);

      ringMesh = new THREE.Mesh(
        new THREE.RingGeometry(effectRadius - 0.1, effectRadius, 28),
        new THREE.MeshBasicMaterial({
          color: 0xfb923c,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.28,
        })
      );
      ringMesh.rotation.x = -Math.PI / 2;
      ringMesh.position.y = 0.06;
      g.add(ringMesh);

      light = new THREE.PointLight(0xff7b29, 2.4, 11);
      light.position.y = 2.1;
      g.add(light);
    } else {
      // spirit_spring
      maxHp = 90;
      duration = 22;
      radius = 0.55;
      effectRadius = 4.2;

      bodyMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.48, 0.68, 0.9, 7),
        new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x0284c7,
          emissiveIntensity: 0.7,
          roughness: 0.2,
          flatShading: true,
        })
      );
      bodyMesh.position.y = 0.45;
      g.add(bodyMesh);

      ringMesh = new THREE.Mesh(
        new THREE.RingGeometry(effectRadius - 0.1, effectRadius, 28),
        new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.34,
        })
      );
      ringMesh.rotation.x = -Math.PI / 2;
      ringMesh.position.y = 0.06;
      g.add(ringMesh);

      light = new THREE.PointLight(0x38bdf8, 1.8, 9);
      light.position.y = 1.0;
      g.add(light);
    }

    this.group.add(g);
    const entity: ConstructEntity = {
      id: this.nextId++,
      type,
      x,
      z,
      hp: maxHp,
      maxHp,
      duration,
      redHotTimer: 0,
      electrifiedTimer: 0,
      tickAccum: 0,
      radius,
      effectRadius,
      group: g,
      bodyMesh,
      ringMesh,
      light,
    };
    this.constructs.push(entity);
    return entity;
  }

  public removeById(id: number): void {
    const idx = this.constructs.findIndex((c) => c.id === id);
    if (idx === -1) return;
    const [removed] = this.constructs.splice(idx, 1);
    this.group.remove(removed.group);
  }

  public damageConstruct(c: ConstructEntity, amount: number): boolean {
    c.hp = Math.max(0, c.hp - amount);
    if (c.hp <= 0) {
      this.removeById(c.id);
      return true;
    }
    return false;
  }

  /**
   * Resolves direct interaction between incoming elemental impacts and 3D Constructs.
   */
  public interactElement(
    x: number,
    z: number,
    radius: number,
    element: ElementType
  ): ConstructInteractionResult {
    const heatedStakes: ConstructEntity[] = [];
    const quenchedStakes: ConstructEntity[] = [];
    const electrifiedStakes: ConstructEntity[] = [];

    for (const c of this.constructs) {
      const dist = Math.hypot(c.x - x, c.z - z);
      if (dist > radius + c.radius + 0.65) continue;

      if (c.type === 'metal_stake') {
        if (element === 'fire') {
          c.redHotTimer = 16.0;
          heatedStakes.push(c);
        } else if (element === 'water' && c.redHotTimer > 0) {
          c.redHotTimer = 0;
          quenchedStakes.push(c);
        } else if (element === 'lightning') {
          c.electrifiedTimer = 4.5;
          electrifiedStakes.push(c);
        }
      }
    }

    return { heatedStakes, quenchedStakes, electrifiedStakes };
  }

  public isProtectedByEarthPillar(x: number, z: number): boolean {
    return this.constructs.some(
      (c) => c.type === 'earth_pillar' && Math.hypot(c.x - x, c.z - z) <= c.effectRadius
    );
  }

  public findBlockingPillar(x: number, z: number, pad = 0.25): ConstructEntity | null {
    for (const c of this.constructs) {
      if (c.type === 'earth_pillar' && Math.hypot(c.x - x, c.z - z) <= c.radius + pad) {
        return c;
      }
    }
    return null;
  }

  public findHardConstructNear(x: number, z: number, radius = 1.15): ConstructEntity | null {
    for (const c of this.constructs) {
      if (
        (c.type === 'earth_pillar' || c.type === 'metal_stake') &&
        Math.hypot(c.x - x, c.z - z) <= c.radius + radius
      ) {
        return c;
      }
    }
    return null;
  }

  public isNearHearthLantern(x: number, z: number): boolean {
    return this.constructs.some(
      (c) => c.type === 'hearth_lantern' && Math.hypot(c.x - x, c.z - z) <= c.effectRadius
    );
  }

  public update(
    dt: number,
    onLanternPulse: (c: ConstructEntity) => void,
    onSpringPulse: (c: ConstructEntity) => void
  ): void {
    const now = performance.now() * 0.006;

    for (let i = this.constructs.length - 1; i >= 0; i--) {
      const c = this.constructs[i];
      c.duration -= dt;
      if (c.duration <= 0) {
        this.group.remove(c.group);
        this.constructs.splice(i, 1);
        continue;
      }

      if (c.redHotTimer > 0) c.redHotTimer = Math.max(0, c.redHotTimer - dt);
      if (c.electrifiedTimer > 0) c.electrifiedTimer = Math.max(0, c.electrifiedTimer - dt);

      if (c.type === 'metal_stake') {
        const mat = c.bodyMesh.material as THREE.MeshStandardMaterial;
        const ringMat = c.ringMesh.material as THREE.MeshBasicMaterial;
        if (c.redHotTimer > 0) {
          mat.color.setHex(0xff5a1f);
          mat.emissive.setHex(0xff3b00);
          mat.emissiveIntensity = 1.35 + Math.sin(now * 2.2) * 0.25;
          ringMat.color.setHex(0xff5a1f);
          ringMat.opacity = 0.6;
          c.light.color.setHex(0xff5a1f);
          c.light.intensity = 2.2;
        } else if (c.electrifiedTimer > 0) {
          mat.color.setHex(0xfef08a);
          mat.emissive.setHex(0xfacc15);
          mat.emissiveIntensity = 1.25;
          ringMat.color.setHex(0xfef08a);
          ringMat.opacity = 0.65;
          c.light.color.setHex(0xfacc15);
          c.light.intensity = 2.0;
        } else {
          mat.color.setHex(0xd4af37);
          mat.emissive.setHex(0x000000);
          mat.emissiveIntensity = 0;
          ringMat.color.setHex(0xeab308);
          ringMat.opacity = 0.32;
          c.light.intensity = 0;
        }
      } else if (c.type === 'hearth_lantern') {
        c.bodyMesh.position.y = 2.05 + Math.sin(now) * 0.16;
        c.bodyMesh.rotation.y += dt * 2.2;
        c.tickAccum += dt;
        if (c.tickAccum >= 2.2) {
          c.tickAccum = 0;
          onLanternPulse(c);
        }
      } else if (c.type === 'spirit_spring') {
        c.tickAccum += dt;
        if (c.tickAccum >= 2.4) {
          c.tickAccum = 0;
          onSpringPulse(c);
        }
      }
    }
  }
}

import * as THREE from 'three';
import { ChainPreviewResult, SurfaceType } from '../types/game';
import { SurfaceGrid } from '../engine/SurfaceGrid';

const MAX_INSTANCES = 1400;
const MAX_PREVIEW = 340;

export class SurfaceRenderer {
  public readonly group = new THREE.Group();

  private meshes: Record<Exclude<SurfaceType, 'none'>, THREE.InstancedMesh>;
  private fireFlames: THREE.InstancedMesh;
  private electricSparks: THREE.InstancedMesh;
  private steamClouds: THREE.InstancedMesh;
  private electricClouds: THREE.InstancedMesh;
  private miasmaClouds: THREE.InstancedMesh;
  private previewMesh: THREE.InstancedMesh;

  private dummy = new THREE.Object3D();
  private colorScratch = new THREE.Color();
  private elapsed = 0;

  constructor() {
    const padGeo = new THREE.CylinderGeometry(0.56, 0.6, 0.08, 6);
    const bridgeGeo = new THREE.BoxGeometry(0.98, 0.24, 0.98);
    const vineGeo = new THREE.DodecahedronGeometry(0.45, 0);
    const pillarGeo = new THREE.CylinderGeometry(0.42, 0.56, 1.35, 6);
    const stakeGeo = new THREE.ConeGeometry(0.26, 1.75, 5);
    const flameGeo = new THREE.ConeGeometry(0.36, 0.92, 5);
    const sparkGeo = new THREE.OctahedronGeometry(0.18, 0);
    const cloudGeo = new THREE.DodecahedronGeometry(0.66, 0);
    const previewGeo = new THREE.RingGeometry(0.3, 0.49, 6);
    previewGeo.rotateX(-Math.PI / 2);

    this.meshes = {
      water: this.makeInstanced(
        padGeo,
        new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          roughness: 0.16,
          metalness: 0.1,
          transparent: true,
          opacity: 0.78,
          flatShading: true,
        })
      ),
      electrified_water: this.makeInstanced(
        padGeo,
        new THREE.MeshStandardMaterial({
          color: 0x5eead4,
          emissive: 0xfacc15,
          emissiveIntensity: 0.85,
          roughness: 0.15,
          transparent: true,
          opacity: 0.9,
          flatShading: true,
        })
      ),
      vines: this.makeInstanced(
        vineGeo,
        new THREE.MeshStandardMaterial({
          color: 0x3f8f3f,
          roughness: 0.88,
          flatShading: true,
        })
      ),
      overgrown_wood: this.makeInstanced(
        bridgeGeo,
        new THREE.MeshStandardMaterial({
          color: 0x22c55e,
          emissive: 0x15803d,
          emissiveIntensity: 0.25,
          roughness: 0.82,
          flatShading: true,
        })
      ),
      fire: this.makeInstanced(
        padGeo,
        new THREE.MeshStandardMaterial({
          color: 0xd9480f,
          emissive: 0xff5a1f,
          emissiveIntensity: 0.95,
          roughness: 0.45,
          transparent: true,
          opacity: 0.88,
          flatShading: true,
        })
      ),
      earth_pillar: this.makeInstanced(
        pillarGeo,
        new THREE.MeshStandardMaterial({
          color: 0xb08968,
          roughness: 0.92,
          flatShading: true,
        })
      ),
      mud: this.makeInstanced(
        padGeo,
        new THREE.MeshStandardMaterial({
          color: 0x5c3d24,
          roughness: 0.3,
          metalness: 0.12,
          transparent: true,
          opacity: 0.92,
          flatShading: true,
        })
      ),
      kiln_stone: this.makeInstanced(
        bridgeGeo,
        new THREE.MeshStandardMaterial({
          color: 0xc26d3a,
          roughness: 0.78,
          flatShading: true,
        })
      ),
      molten_lava: this.makeInstanced(
        padGeo,
        new THREE.MeshStandardMaterial({
          color: 0xea580c,
          emissive: 0xff4500,
          emissiveIntensity: 1.25,
          roughness: 0.35,
          flatShading: true,
        })
      ),
      metal_stake: this.makeInstanced(
        stakeGeo,
        new THREE.MeshStandardMaterial({
          color: 0xd4af37,
          roughness: 0.28,
          metalness: 0.75,
          flatShading: true,
        })
      ),
      red_hot_metal: this.makeInstanced(
        stakeGeo,
        new THREE.MeshStandardMaterial({
          color: 0xff5a1f,
          emissive: 0xff3b00,
          emissiveIntensity: 1.5,
          roughness: 0.22,
          metalness: 0.55,
          flatShading: true,
        })
      ),
    };

    this.fireFlames = this.makeInstanced(
      flameGeo,
      new THREE.MeshStandardMaterial({
        color: 0xffa928,
        emissive: 0xff6b2b,
        emissiveIntensity: 1.35,
        roughness: 0.25,
        flatShading: true,
      })
    );

    this.electricSparks = this.makeInstanced(
      sparkGeo,
      new THREE.MeshBasicMaterial({ color: 0xfef08a })
    );

    this.steamClouds = this.makeInstanced(
      cloudGeo,
      new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        roughness: 0.9,
        transparent: true,
        opacity: 0.58,
        flatShading: true,
      })
    );

    this.electricClouds = this.makeInstanced(
      cloudGeo,
      new THREE.MeshStandardMaterial({
        color: 0xe0f2fe,
        emissive: 0xfacc15,
        emissiveIntensity: 0.7,
        roughness: 0.6,
        transparent: true,
        opacity: 0.7,
        flatShading: true,
      })
    );

    this.miasmaClouds = this.makeInstanced(
      cloudGeo,
      new THREE.MeshStandardMaterial({
        color: 0x4d7c0f,
        emissive: 0x365314,
        emissiveIntensity: 0.55,
        roughness: 0.85,
        transparent: true,
        opacity: 0.62,
        flatShading: true,
      })
    );

    this.previewMesh = this.makeInstanced(
      previewGeo,
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.94,
      }),
      MAX_PREVIEW
    );

    Object.values(this.meshes).forEach((m) => this.group.add(m));
    this.group.add(
      this.fireFlames,
      this.electricSparks,
      this.steamClouds,
      this.electricClouds,
      this.miasmaClouds,
      this.previewMesh
    );
  }

  private makeInstanced(
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    max = MAX_INSTANCES
  ): THREE.InstancedMesh {
    const inst = new THREE.InstancedMesh(geo, mat, max);
    inst.count = 0;
    inst.frustumCulled = false;
    inst.castShadow = true;
    inst.receiveShadow = true;
    return inst;
  }

  public sync(grid: SurfaceGrid, dt: number): void {
    this.elapsed += dt;

    const counts: Record<Exclude<SurfaceType, 'none'>, number> = {
      water: 0,
      electrified_water: 0,
      vines: 0,
      overgrown_wood: 0,
      fire: 0,
      earth_pillar: 0,
      mud: 0,
      kiln_stone: 0,
      molten_lava: 0,
      metal_stake: 0,
      red_hot_metal: 0,
    };
    let flameCount = 0;
    let sparkCount = 0;
    let steamCount = 0;
    let elecCloudCount = 0;
    let miasmaCount = 0;

    for (let i = 0; i < grid.cells.length; i++) {
      const c = grid.cells[i];
      if (c.surface === 'none' && c.cloud === 'none') continue;

      const { x, z } = grid.gridToWorld(c.gx, c.gz);
      const phase = (c.gx * 0.73 + c.gz * 1.17) % 6.28;

      if (c.surface !== 'none') {
        const skipPlainChasmWater = c.isDeepChasm && c.surface === 'water';
        if (!skipPlainChasmWater) {
          const idx = counts[c.surface];
          if (idx < MAX_INSTANCES) {
            let y = 0.045;
            let sy = 1.0;
            let sxz = 1.0;
            if (c.surface === 'vines') {
              y = 0.24;
              sy = 0.55;
              sxz = 1.15;
            } else if (c.surface === 'overgrown_wood' || c.surface === 'kiln_stone') {
              y = c.isDeepChasm ? 0.03 : 0.1;
            } else if (c.surface === 'earth_pillar') {
              y = 0.65;
            } else if (c.surface === 'metal_stake' || c.surface === 'red_hot_metal') {
              y = 0.82;
              sxz = c.surface === 'red_hot_metal' ? 1.05 + Math.sin(this.elapsed * 10 + phase) * 0.06 : 1.0;
            } else if (c.surface === 'water' || c.surface === 'electrified_water') {
              sxz = 1 + Math.sin(this.elapsed * 3.5 + phase) * 0.04;
            }

            this.dummy.position.set(x, y, z);
            this.dummy.rotation.set(0, phase, 0);
            this.dummy.scale.set(sxz, sy, sxz);
            this.dummy.updateMatrix();
            this.meshes[c.surface].setMatrixAt(idx, this.dummy.matrix);
            counts[c.surface] = idx + 1;
          }
        }

        if ((c.surface === 'fire' || c.surface === 'molten_lava') && flameCount < MAX_INSTANCES) {
          const flicker = 0.74 + Math.sin(this.elapsed * 14 + phase * 3) * 0.34;
          this.dummy.position.set(x, (c.surface === 'molten_lava' ? 0.32 : 0.44) * flicker, z);
          this.dummy.rotation.set(0, this.elapsed * 2 + phase, 0);
          this.dummy.scale.set(0.9, flicker, 0.9);
          this.dummy.updateMatrix();
          this.fireFlames.setMatrixAt(flameCount++, this.dummy.matrix);
        }

        if (
          (c.surface === 'electrified_water' || c.surface === 'red_hot_metal') &&
          sparkCount < MAX_INSTANCES
        ) {
          const hop = Math.abs(Math.sin(this.elapsed * 15 + phase * 4));
          this.dummy.position.set(
            x,
            (c.surface === 'red_hot_metal' ? 1.45 : 0.25) + hop * 0.5,
            z
          );
          this.dummy.rotation.set(this.elapsed * 6, phase, this.elapsed * 4);
          this.dummy.scale.setScalar(0.55 + hop * 0.6);
          this.dummy.updateMatrix();
          this.electricSparks.setMatrixAt(sparkCount++, this.dummy.matrix);
        }
      }

      if (c.cloud !== 'none') {
        const bob = Math.sin(this.elapsed * 2.1 + phase) * 0.18;
        const scale = 0.88 + Math.sin(this.elapsed * 1.6 + phase) * 0.14;
        this.dummy.position.set(x, 1.35 + bob, z);
        this.dummy.rotation.set(phase * 0.3, this.elapsed * 0.45 + phase, 0);
        this.dummy.scale.set(scale * 1.18, scale * 0.82, scale * 1.18);
        this.dummy.updateMatrix();

        if (c.cloud === 'steam' && steamCount < MAX_INSTANCES) {
          this.steamClouds.setMatrixAt(steamCount++, this.dummy.matrix);
        } else if (c.cloud === 'electrified_steam' && elecCloudCount < MAX_INSTANCES) {
          this.electricClouds.setMatrixAt(elecCloudCount++, this.dummy.matrix);
        } else if (c.cloud === 'miasma' && miasmaCount < MAX_INSTANCES) {
          this.miasmaClouds.setMatrixAt(miasmaCount++, this.dummy.matrix);
        }
      }
    }

    (Object.keys(counts) as Array<Exclude<SurfaceType, 'none'>>).forEach((key) => {
      const m = this.meshes[key];
      m.count = counts[key];
      m.instanceMatrix.needsUpdate = true;
    });

    this.fireFlames.count = flameCount;
    this.fireFlames.instanceMatrix.needsUpdate = true;
    this.electricSparks.count = sparkCount;
    this.electricSparks.instanceMatrix.needsUpdate = true;
    this.steamClouds.count = steamCount;
    this.steamClouds.instanceMatrix.needsUpdate = true;
    this.electricClouds.count = elecCloudCount;
    this.electricClouds.instanceMatrix.needsUpdate = true;
    this.miasmaClouds.count = miasmaCount;
    this.miasmaClouds.instanceMatrix.needsUpdate = true;

    grid.dirty = false;
  }

  public syncPreview(grid: SurfaceGrid, preview: ChainPreviewResult | null): void {
    if (!preview || preview.cells.length === 0) {
      this.previewMesh.count = 0;
      return;
    }

    const pulse = 0.92 + Math.sin(this.elapsed * 12) * 0.1;
    let count = 0;
    for (const c of preview.cells) {
      if (count >= MAX_PREVIEW) break;
      const { x, z } = grid.gridToWorld(c.gx, c.gz);
      this.dummy.position.set(x, 0.2, z);
      this.dummy.rotation.set(0, this.elapsed * 1.5, 0);
      this.dummy.scale.setScalar(pulse);
      this.dummy.updateMatrix();
      this.previewMesh.setMatrixAt(count, this.dummy.matrix);

      if (c.kind === 'quench') this.colorScratch.setHex(0xff5a1f);
      else if (c.kind === 'conduct') this.colorScratch.setHex(0xfef08a);
      else if (c.kind === 'bridge') this.colorScratch.setHex(0x4ade80);
      else if (c.kind === 'wind') this.colorScratch.setHex(0x5eead4);
      else if (c.kind === 'chain') this.colorScratch.setHex(0xfb923c);
      else this.colorScratch.setHex(0xffffff);

      this.previewMesh.setColorAt(count, this.colorScratch);
      count++;
    }

    this.previewMesh.count = count;
    this.previewMesh.instanceMatrix.needsUpdate = true;
    if (this.previewMesh.instanceColor) {
      this.previewMesh.instanceColor.needsUpdate = true;
    }
  }
}

import * as THREE from 'three';

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  scale: number;
  gravity: number;
  color: THREE.Color;
}

interface ShockwaveRing {
  mesh: THREE.Mesh;
  life: number;
  maxLife: number;
  maxScale: number;
}

interface SlashArc {
  mesh: THREE.Mesh;
  life: number;
  maxLife: number;
  spinDir: number;
}

interface LightningBolt {
  line: THREE.Line;
  life: number;
  maxLife: number;
}

const MAX_PARTICLES = 640;

export class ParticleSystem {
  public readonly group = new THREE.Group();

  private particles: Particle[] = [];
  private instanced: THREE.InstancedMesh;
  private dummy = new THREE.Object3D();
  private rings: ShockwaveRing[] = [];
  private slashes: SlashArc[] = [];
  private bolts: LightningBolt[] = [];

  constructor() {
    const geo = new THREE.OctahedronGeometry(0.16, 0);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.instanced = new THREE.InstancedMesh(geo, mat, MAX_PARTICLES);
    this.instanced.count = 0;
    this.instanced.frustumCulled = false;
    this.group.add(this.instanced);
  }

  public burst(
    x: number,
    y: number,
    z: number,
    colorHex: number,
    count = 16,
    speed = 5.5,
    gravity = 9.0,
    scale = 1.0
  ): void {
    for (let i = 0; i < count; i++) {
      if (this.particles.length >= MAX_PARTICLES) this.particles.shift();
      const angle = Math.random() * Math.PI * 2;
      const spd = (0.35 + Math.random() * 0.85) * speed;
      const vy = (0.4 + Math.random() * 0.9) * speed * 0.8;
      this.particles.push({
        x: x + (Math.random() - 0.5) * 0.4,
        y: y + Math.random() * 0.3,
        z: z + (Math.random() - 0.5) * 0.4,
        vx: Math.cos(angle) * spd,
        vy,
        vz: Math.sin(angle) * spd,
        life: 0.42 + Math.random() * 0.42,
        maxLife: 0.84,
        scale: scale * (0.65 + Math.random() * 0.7),
        gravity,
        color: new THREE.Color(colorHex),
      });
    }
  }

  public spawnSlashArc(
    x: number,
    z: number,
    facingAngle: number,
    colorHex: number,
    radius = 2.6,
    step: 1 | 2 | 3 = 1
  ): void {
    const span = step === 3 ? Math.PI * 1.1 : Math.PI * 0.75;
    const geo = new THREE.RingGeometry(radius * 0.52, radius, 16, 1, -span / 2, span);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: step === 3 ? 0.95 : 0.78,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, 0.95, z);
    // Align ring center (+X) to facingAngle (atan2(dx, dz))
    mesh.rotation.y = facingAngle - Math.PI / 2;
    this.group.add(mesh);
    this.slashes.push({
      mesh,
      life: step === 3 ? 0.22 : 0.15,
      maxLife: step === 3 ? 0.22 : 0.15,
      spinDir: step === 2 ? -1 : 1,
    });
  }

  public spawnShockwave(x: number, z: number, colorHex: number, radius = 3.2): void {
    const geo = new THREE.RingGeometry(0.75, 1.0, 22);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, 0.14, z);
    mesh.scale.setScalar(0.35);
    this.group.add(mesh);
    this.rings.push({ mesh, life: 0.36, maxLife: 0.36, maxScale: radius });
  }

  public spawnLightningBolt(
    x1: number,
    y1: number,
    z1: number,
    x2: number,
    y2: number,
    z2: number,
    colorHex = 0xfef08a
  ): void {
    const segments = 6;
    const points: THREE.Vector3[] = [];
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const jitter = i === 0 || i === segments ? 0 : 0.45;
      points.push(
        new THREE.Vector3(
          THREE.MathUtils.lerp(x1, x2, t) + (Math.random() - 0.5) * jitter,
          THREE.MathUtils.lerp(y1, y2, t) + (Math.random() - 0.5) * jitter * 0.8,
          THREE.MathUtils.lerp(z1, z2, t) + (Math.random() - 0.5) * jitter
        )
      );
    }
    const geo = new THREE.BufferGeometry().setFromPoints(points);
    const mat = new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 1 });
    const line = new THREE.Line(geo, mat);
    this.group.add(line);
    this.bolts.push({ line, life: 0.24, maxLife: 0.24 });
  }

  public update(dt: number): void {
    let write = 0;
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) continue;

      p.vy -= p.gravity * dt;
      p.x += p.vx * dt;
      p.y = Math.max(0.05, p.y + p.vy * dt);
      p.z += p.vz * dt;

      const t = p.life / p.maxLife;
      this.dummy.position.set(p.x, p.y, p.z);
      this.dummy.rotation.set(p.life * 6, p.life * 4, 0);
      this.dummy.scale.setScalar(p.scale * Math.min(1, t * 1.4));
      this.dummy.updateMatrix();
      this.instanced.setMatrixAt(write, this.dummy.matrix);
      this.instanced.setColorAt(write, p.color);
      this.particles[write] = p;
      write++;
    }
    this.particles.length = write;
    this.instanced.count = write;
    this.instanced.instanceMatrix.needsUpdate = true;
    if (this.instanced.instanceColor) this.instanced.instanceColor.needsUpdate = true;

    for (let i = this.slashes.length - 1; i >= 0; i--) {
      const s = this.slashes[i];
      s.life -= dt;
      if (s.life <= 0) {
        this.group.remove(s.mesh);
        s.mesh.geometry.dispose();
        (s.mesh.material as THREE.Material).dispose();
        this.slashes.splice(i, 1);
        continue;
      }
      s.mesh.rotation.y += s.spinDir * dt * 6.5;
      (s.mesh.material as THREE.MeshBasicMaterial).opacity = (s.life / s.maxLife) * 0.9;
    }

    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.life -= dt;
      if (r.life <= 0) {
        this.group.remove(r.mesh);
        r.mesh.geometry.dispose();
        (r.mesh.material as THREE.Material).dispose();
        this.rings.splice(i, 1);
        continue;
      }
      const progress = 1 - r.life / r.maxLife;
      const scale = THREE.MathUtils.lerp(0.35, r.maxScale, 1 - Math.pow(1 - progress, 2));
      r.mesh.scale.setScalar(scale);
      (r.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - progress) * 0.85;
    }

    for (let i = this.bolts.length - 1; i >= 0; i--) {
      const b = this.bolts[i];
      b.life -= dt;
      if (b.life <= 0) {
        this.group.remove(b.line);
        b.line.geometry.dispose();
        (b.line.material as THREE.Material).dispose();
        this.bolts.splice(i, 1);
        continue;
      }
      (b.line.material as THREE.LineBasicMaterial).opacity = b.life / b.maxLife;
    }
  }
}

import * as THREE from 'three';

function flatMat(
  color: number,
  options: {
    roughness?: number;
    metalness?: number;
    emissive?: number;
    emissiveIntensity?: number;
    transparent?: boolean;
    opacity?: number;
  } = {}
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    flatShading: true,
    roughness: options.roughness ?? 0.85,
    metalness: options.metalness ?? 0.08,
    emissive: options.emissive ?? 0x000000,
    emissiveIntensity: options.emissiveIntensity ?? 0,
    transparent: options.transparent ?? false,
    opacity: options.opacity ?? 1,
  });
}

/**
 * Generates a crisp architectural greybox metric grid texture (1m minor lines, 4m major lines).
 */
export function createGreyboxGridTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#cfccc4';
  ctx.fillRect(0, 0, size, size);

  // Subtle architectural tile shading
  ctx.fillStyle = '#c8c4bc';
  ctx.fillRect(0, 0, size / 2, size / 2);
  ctx.fillRect(size / 2, size / 2, size / 2, size / 2);

  // Minor 1m grid lines
  ctx.strokeStyle = 'rgba(70, 68, 62, 0.16)';
  ctx.lineWidth = 2;
  const step = size / 4;
  for (let i = 0; i <= 4; i++) {
    ctx.beginPath();
    ctx.moveTo(i * step, 0);
    ctx.lineTo(i * step, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i * step);
    ctx.lineTo(size, i * step);
    ctx.stroke();
  }

  // Major 4m border line
  ctx.strokeStyle = 'rgba(52, 50, 46, 0.32)';
  ctx.lineWidth = 4;
  ctx.strokeRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(22, 26);
  tex.anisotropy = 4;
  return tex;
}

export interface CharacterRig {
  root: THREE.Group;
  body: THREE.Group;
  orb: THREE.Mesh;
  light: THREE.PointLight;
  ring: THREE.Mesh;
}

/**
 * Clean readable greybox pawn for Player or Companion NPC.
 */
export function createGreyboxActorRig(
  bodyColor: number,
  accentColor: number,
  ringColor: number,
  scale = 1.0
): CharacterRig {
  const root = new THREE.Group();
  const body = new THREE.Group();
  body.scale.setScalar(scale);
  root.add(body);

  const torso = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.34, 0.65, 4, 8),
    flatMat(bodyColor, { roughness: 0.72 })
  );
  torso.position.y = 0.72;
  torso.castShadow = true;
  torso.receiveShadow = true;
  body.add(torso);

  const shoulder = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.44, 0.22, 6),
    flatMat(accentColor, { roughness: 0.55, metalness: 0.25 })
  );
  shoulder.position.y = 1.02;
  shoulder.castShadow = true;
  body.add(shoulder);

  const head = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.24, 0),
    flatMat(0xebe7df, { roughness: 0.75 })
  );
  head.position.y = 1.35;
  head.castShadow = true;
  body.add(head);

  // Direction visor so facing is immediately clear in greybox
  const visor = new THREE.Mesh(
    new THREE.BoxGeometry(0.26, 0.09, 0.14),
    flatMat(0x27272a, { roughness: 0.3 })
  );
  visor.position.set(0, 1.37, 0.2);
  body.add(visor);

  // Floating elemental focus orb beside right shoulder
  const orb = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.19, 0),
    flatMat(accentColor, {
      emissive: accentColor,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    })
  );
  orb.position.set(0.55, 1.18, 0.18);
  body.add(orb);

  const light = new THREE.PointLight(accentColor, 1.5, 6.5);
  light.position.set(0.55, 1.18, 0.18);
  body.add(light);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.52 * scale, 0.64 * scale, 18),
    new THREE.MeshBasicMaterial({
      color: ringColor,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.78,
    })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.05;
  root.add(ring);

  return { root, body, orb, light, ring };
}

export type EnemyKind =
  | 'bramble_stalker'
  | 'ember_slinger'
  | 'bronze_golem'
  | 'storm_wisp'
  | 'boss_furnace';

export interface EnemyRig {
  root: THREE.Group;
  core: THREE.Mesh;
  orbiters: THREE.Object3D[];
}

export function createEnemyMesh(kind: EnemyKind): EnemyRig {
  const root = new THREE.Group();
  const orbiters: THREE.Object3D[] = [];
  let core: THREE.Mesh;

  if (kind === 'bramble_stalker') {
    core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.6, 0),
      flatMat(0x3f6212, { roughness: 0.8 })
    );
    core.position.y = 0.65;
    core.castShadow = true;
    root.add(core);
    const eye = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.14, 0.2),
      flatMat(0xfbbf24, { emissive: 0xf59e0b, emissiveIntensity: 0.9 })
    );
    eye.position.set(0, 0.72, 0.48);
    root.add(eye);
  } else if (kind === 'ember_slinger') {
    core = new THREE.Mesh(
      new THREE.ConeGeometry(0.48, 1.3, 6),
      flatMat(0x9a3412, { roughness: 0.75 })
    );
    core.position.y = 0.68;
    core.castShadow = true;
    root.add(core);
    const crown = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.24, 0),
      flatMat(0xff6b2b, { emissive: 0xff5a1f, emissiveIntensity: 1.0 })
    );
    crown.position.y = 1.5;
    root.add(crown);
    orbiters.push(crown);
  } else if (kind === 'bronze_golem') {
    core = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 1.25, 0.95),
      flatMat(0x78716c, { roughness: 0.6, metalness: 0.45 })
    );
    core.position.y = 1.1;
    core.castShadow = true;
    root.add(core);
    const plate = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 0.35, 0.4),
      flatMat(0xca8a04, { roughness: 0.35, metalness: 0.7 })
    );
    plate.position.y = 1.45;
    root.add(plate);
  } else if (kind === 'storm_wisp') {
    core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.56, 0),
      flatMat(0x0f766e, { emissive: 0x14b8a6, emissiveIntensity: 0.55, roughness: 0.35 })
    );
    core.position.y = 1.25;
    core.castShadow = true;
    root.add(core);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.84, 0.06, 5, 10),
      flatMat(0xfde047, { emissive: 0xfacc15, emissiveIntensity: 0.9 })
    );
    ring.position.y = 1.25;
    ring.rotation.x = Math.PI / 3;
    root.add(ring);
    orbiters.push(ring);
  } else {
    // Greybox Boss: Five-Phase Furnace Core
    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(1.1, 1.45, 1.2, 8),
      flatMat(0x44403c, { roughness: 0.7, metalness: 0.35 })
    );
    plinth.position.y = 0.6;
    plinth.castShadow = true;
    root.add(plinth);

    const chassis = new THREE.Mesh(
      new THREE.DodecahedronGeometry(1.4, 0),
      flatMat(0x57534e, { roughness: 0.55, metalness: 0.45 })
    );
    chassis.position.y = 2.15;
    chassis.castShadow = true;
    root.add(chassis);

    core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.76, 0),
      flatMat(0xf97316, { emissive: 0xea580c, emissiveIntensity: 1.2, roughness: 0.2 })
    );
    core.position.set(0, 2.15, 0.92);
    root.add(core);

    const light = new THREE.PointLight(0xf97316, 2.8, 12);
    light.position.set(0, 2.3, 0.9);
    root.add(light);

    const phaseColors = [0x4ade80, 0xfb923c, 0x38bdf8, 0xd4a373, 0xeab308];
    phaseColors.forEach((col, idx) => {
      const pivot = new THREE.Group();
      pivot.position.y = 2.4;
      pivot.rotation.y = (idx * Math.PI * 2) / 5;
      const orb = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.28, 0),
        flatMat(col, { emissive: col, emissiveIntensity: 0.85 })
      );
      orb.position.x = 2.25;
      pivot.add(orb);
      root.add(pivot);
      orbiters.push(pivot);
    });
  }

  return { root, core, orbiters };
}

export function createCampfireProp(): {
  group: THREE.Group;
  flame: THREE.Mesh;
  light: THREE.PointLight;
} {
  const group = new THREE.Group();
  const stoneMat = flatMat(0x78716c);
  for (let i = 0; i < 7; i++) {
    const ang = (i / 7) * Math.PI * 2;
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), stoneMat);
    rock.position.set(Math.cos(ang) * 0.72, 0.14, Math.sin(ang) * 0.72);
    rock.castShadow = true;
    group.add(rock);
  }
  const logMat = flatMat(0x713f12);
  for (let i = 0; i < 3; i++) {
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 1.0, 5), logMat);
    log.position.y = 0.24;
    log.rotation.z = Math.PI / 2.4;
    log.rotation.y = (i * Math.PI) / 3;
    log.castShadow = true;
    group.add(log);
  }
  const flame = new THREE.Mesh(
    new THREE.ConeGeometry(0.46, 1.2, 5),
    flatMat(0xff7b29, { emissive: 0xff5a1f, emissiveIntensity: 1.45, roughness: 0.2 })
  );
  flame.position.y = 0.75;
  flame.visible = false;
  group.add(flame);

  const light = new THREE.PointLight(0xff7b29, 0, 12);
  light.position.y = 1.2;
  group.add(light);

  return { group, flame, light };
}

export function createFruitTreeProp(): {
  group: THREE.Group;
  canopy: THREE.Mesh;
  fruits: THREE.Group;
} {
  const group = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.34, 2.2, 6),
    flatMat(0x6b5344)
  );
  trunk.position.y = 1.1;
  trunk.castShadow = true;
  group.add(trunk);

  const canopy = new THREE.Mesh(
    new THREE.DodecahedronGeometry(1.15, 0),
    flatMat(0x8c857b, { roughness: 0.9 }) // starts dry grey until watered!
  );
  canopy.position.y = 2.55;
  canopy.castShadow = true;
  group.add(canopy);

  const fruits = new THREE.Group();
  const fruitMat = flatMat(0xef4444, { emissive: 0xdc2626, emissiveIntensity: 0.45 });
  const offsets: Array<[number, number, number]> = [
    [-0.75, 2.1, 0.55],
    [0.72, 2.2, 0.45],
    [0.0, 1.95, 0.9],
    [-0.45, 2.4, -0.75],
  ];
  for (const [fx, fy, fz] of offsets) {
    const f = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), fruitMat);
    f.position.set(fx, fy, fz);
    fruits.add(f);
  }
  fruits.visible = false;
  group.add(fruits);

  return { group, canopy, fruits };
}

export function createMiasmaVentProp(): {
  group: THREE.Group;
  plugMesh: THREE.Mesh;
} {
  const group = new THREE.Group();
  const crater = new THREE.Mesh(
    new THREE.CylinderGeometry(0.85, 1.2, 0.42, 7),
    flatMat(0x3f3f46, { roughness: 0.9 })
  );
  crater.position.y = 0.21;
  group.add(crater);

  const core = new THREE.Mesh(
    new THREE.CylinderGeometry(0.58, 0.58, 0.08, 7),
    flatMat(0x4d7c0f, { emissive: 0x65a30d, emissiveIntensity: 0.9 })
  );
  core.position.y = 0.43;
  group.add(core);

  const plugMesh = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.95, 0),
    flatMat(0xb08968, { roughness: 0.88 })
  );
  plugMesh.position.y = 0.72;
  plugMesh.visible = false;
  plugMesh.castShadow = true;
  group.add(plugMesh);

  return { group, plugMesh };
}

export function createAwakeningObelisk(colorHex: number): {
  group: THREE.Group;
  crystal: THREE.Mesh;
  ring: THREE.Mesh;
  light: THREE.PointLight;
} {
  const group = new THREE.Group();
  const ped = new THREE.Mesh(
    new THREE.CylinderGeometry(0.75, 0.95, 0.6, 6),
    flatMat(0x9a968e)
  );
  ped.position.y = 0.3;
  ped.castShadow = true;
  ped.receiveShadow = true;
  group.add(ped);

  const pillar = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 2.2, 0.7),
    flatMat(0x7a7770)
  );
  pillar.position.y = 1.65;
  pillar.castShadow = true;
  group.add(pillar);

  const crystal = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.5, 0),
    flatMat(colorHex, { emissive: colorHex, emissiveIntensity: 1.0, roughness: 0.2 })
  );
  crystal.position.y = 3.25;
  group.add(crystal);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.15, 1.38, 20),
    new THREE.MeshBasicMaterial({
      color: colorHex,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.75,
    })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.06;
  group.add(ring);

  const light = new THREE.PointLight(colorHex, 2.2, 10);
  light.position.y = 3.2;
  group.add(light);

  return { group, crystal, ring, light };
}

export function createBrambleWall(width = 8.0): THREE.Group {
  const g = new THREE.Group();
  const vineMat = flatMat(0x4d3b27, { roughness: 0.92 });
  const leafMat = flatMat(0x3f6212, { roughness: 0.85 });
  const count = Math.max(6, Math.floor(width * 1.4));
  for (let i = 0; i < count; i++) {
    const x = -width / 2 + (i + 0.5) * (width / count);
    const bush = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.72 + (i % 3) * 0.14, 0),
      i % 2 === 0 ? vineMat : leafMat
    );
    bush.position.set(x, 0.72 + (i % 2) * 0.25, ((i % 3) - 1) * 0.26);
    bush.castShadow = true;
    g.add(bush);
  }
  return g;
}

export function createLightningConduit(): {
  group: THREE.Group;
  crystal: THREE.Mesh;
  light: THREE.PointLight;
} {
  const group = new THREE.Group();
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.72, 1.7, 6),
    flatMat(0x827e76)
  );
  base.position.y = 0.85;
  base.castShadow = true;
  group.add(base);

  const coil = new THREE.Mesh(
    new THREE.TorusGeometry(0.56, 0.09, 5, 8),
    flatMat(0xd4af37, { roughness: 0.35, metalness: 0.7 })
  );
  coil.position.y = 1.7;
  coil.rotation.x = Math.PI / 2;
  group.add(coil);

  const crystal = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.42, 0),
    flatMat(0x52525b, { roughness: 0.3, emissive: 0x000000, emissiveIntensity: 0 })
  );
  crystal.position.y = 2.4;
  group.add(crystal);

  const light = new THREE.PointLight(0xfacc15, 0, 11);
  light.position.y = 2.4;
  group.add(light);

  return { group, crystal, light };
}

export function createSealedGate(width = 9.4): { group: THREE.Group; barrier: THREE.Group } {
  const group = new THREE.Group();
  const stoneMat = flatMat(0x9e9b94);
  for (const side of [-1, 1]) {
    const tower = new THREE.Mesh(new THREE.BoxGeometry(1.5, 4.6, 1.7), stoneMat);
    tower.position.set(side * (width / 2 + 0.55), 2.3, 0);
    tower.castShadow = true;
    group.add(tower);
  }
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(width + 2.6, 0.85, 1.7), stoneMat);
  lintel.position.set(0, 4.6, 0);
  lintel.castShadow = true;
  group.add(lintel);

  const barrier = new THREE.Group();
  const barMat = flatMat(0xeab308, {
    emissive: 0xf59e0b,
    emissiveIntensity: 0.8,
    transparent: true,
    opacity: 0.76,
  });
  for (let i = -3; i <= 3; i++) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 4.0, 6), barMat);
    bar.position.set(i * (width / 7.5), 2.0, 0);
    barrier.add(bar);
  }
  group.add(barrier);
  return { group, barrier };
}

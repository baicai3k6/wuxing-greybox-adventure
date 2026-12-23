import * as THREE from 'three';
import { SurfaceGrid } from '../engine/SurfaceGrid';
import { ElementType, ZoneId } from '../types/game';
import { ABILITIES } from '../engine/ElementalRules';
import {
  createAwakeningObelisk,
  createBrambleWall,
  createCampfireProp,
  createFruitTreeProp,
  createGreyboxGridTexture,
  createLightningConduit,
  createMiasmaVentProp,
  createSealedGate,
} from './MeshFactory';

export interface CampfireEntity {
  id: string;
  x: number;
  z: number;
  lit: boolean;
  group: THREE.Group;
  flame: THREE.Mesh;
  light: THREE.PointLight;
}

export interface FruitTreeEntity {
  id: string;
  x: number;
  z: number;
  bloomed: boolean;
  fruitsAvailable: number;
  regrowTimer: number;
  group: THREE.Group;
  canopy: THREE.Mesh;
  fruits: THREE.Group;
}

export interface MiasmaVentEntity {
  id: string;
  x: number;
  z: number;
  plugged: boolean;
  emitAccum: number;
  group: THREE.Group;
  plugMesh: THREE.Mesh;
}

export interface ObeliskEntity {
  id: string;
  element: ElementType;
  x: number;
  z: number;
  unlocked: boolean;
  labelZh: string;
  group: THREE.Group;
  crystal: THREE.Mesh;
  ring: THREE.Mesh;
  light: THREE.PointLight;
}

export interface BrambleEntity {
  id: string;
  x: number;
  z: number;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  intact: boolean;
  mesh: THREE.Group;
}

export interface ConduitEntity {
  id: string;
  x: number;
  z: number;
  chargeTimer: number;
  locked: boolean;
  group: THREE.Group;
  crystal: THREE.Mesh;
  light: THREE.PointLight;
}

export interface GateEntity {
  id: string;
  x: number;
  z: number;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  open: boolean;
  openProgress: number;
  group: THREE.Group;
  barrier: THREE.Group;
}

export interface GreyboxWorld {
  root: THREE.Group;
  campfires: CampfireEntity[];
  fruitTrees: FruitTreeEntity[];
  miasmaVents: MiasmaVentEntity[];
  obelisks: ObeliskEntity[];
  brambles: BrambleEntity[];
  conduits: ConduitEntity[];
  crucibleGate: GateEntity;
  chasmWaterMesh: THREE.Mesh;
}

export function getZoneAtZ(z: number): { id: ZoneId; subtitle: string; name: string } {
  if (z >= 20) {
    return { id: 'camp', subtitle: 'GREYBOX ZONE I', name: '营地求生区 · Survival Camp' };
  }
  if (z >= -3) {
    return { id: 'chasm', subtitle: 'GREYBOX ZONE II', name: '断河藤桥区 · Chasm & Forge' };
  }
  if (z >= -24) {
    return { id: 'miasma_yard', subtitle: 'GREYBOX ZONE III', name: '毒瘴雷脉区 · Miasma & Circuit' };
  }
  return { id: 'crucible', subtitle: 'GREYBOX ZONE IV', name: '五行熔炉测试场 · Boss Crucible' };
}

export function buildGreyboxWorld(grid: SurfaceGrid): GreyboxWorld {
  const root = new THREE.Group();

  // Architectural Greybox Ground with 1m/4m metric grid
  const gridTex = createGreyboxGridTexture();
  const groundMat = new THREE.MeshStandardMaterial({
    map: gridTex,
    roughness: 0.92,
    metalness: 0.02,
  });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(88, 104), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.01;
  ground.receiveShadow = true;
  root.add(ground);

  const wallMat = new THREE.MeshStandardMaterial({
    color: 0x9c9890,
    roughness: 0.9,
    flatShading: true,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0xb6b2aa,
    roughness: 0.85,
    flatShading: true,
  });

  const addWall = (minX: number, maxX: number, minZ: number, maxZ: number, height = 2.6): void => {
    grid.setBlockedRect(minX, maxX, minZ, maxZ, true);
    const w = maxX - minX;
    const d = maxZ - minZ;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, height, d), wallMat);
    mesh.position.set((minX + maxX) / 2, height / 2, (minZ + maxZ) / 2);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    root.add(mesh);
  };

  // Perimeter Greybox Walls
  addWall(-38, -24, -46, 46, 3.2);
  addWall(24, 38, -46, 46, 3.2);
  addWall(-24, 24, 42, 46, 3.2);
  addWall(-24, 24, -46, -43, 3.2);

  // Zone Dividers
  addWall(-24, -4.2, 19.2, 21.0, 2.6);
  addWall(4.2, 24, 19.2, 21.0, 2.6);

  addWall(-24, -5.2, -3.8, -2.2, 2.6);
  addWall(5.2, 24, -3.8, -2.2, 2.6);

  addWall(-24, -5.0, -24.8, -23.2, 3.2);
  addWall(5.0, 24, -24.8, -23.2, 3.2);

  // Greybox Cover Blocks in Arenas (great for Wind wall-slam & cover testing!)
  const blockCoords: Array<[number, number]> = [
    [-12, 26],
    [12, 26],
    [-13, 3],
    [13, 3],
    [-12, -16],
    [12, -16],
    [-11, -31],
    [11, -31],
    [-11, -38],
    [11, -38],
  ];
  for (const [bx, bz] of blockCoords) {
    grid.setBlockedRect(bx - 0.9, bx + 0.9, bz - 0.9, bz + 0.9, true);
    const block = new THREE.Mesh(new THREE.BoxGeometry(1.8, 2.4, 1.8), trimMat);
    block.position.set(bx, 1.2, bz);
    block.castShadow = true;
    block.receiveShadow = true;
    root.add(block);
  }

  // === ZONE 2: DEEP CHASM RIVER (Must bridge with Water + Wood = Overgrown Vine Bridge!) ===
  grid.setDeepChasmRect(-23.5, 23.5, 7.2, 12.8);
  const chasmWaterMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(48, 6.0),
    new THREE.MeshStandardMaterial({
      color: 0x0e7490,
      emissive: 0x083344,
      emissiveIntensity: 0.3,
      roughness: 0.16,
      transparent: true,
      opacity: 0.88,
    })
  );
  chasmWaterMesh.rotation.x = -Math.PI / 2;
  chasmWaterMesh.position.set(0, -0.04, 10);
  root.add(chasmWaterMesh);

  // Central greybox islet in chasm to guide vine bridging
  const islet = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.35, 2.4), trimMat);
  islet.position.set(0, -0.04, 10);
  islet.receiveShadow = true;
  root.add(islet);
  for (let gx = 39; gx <= 40; gx++) {
    for (let gz = 57; gz <= 58; gz++) {
      const c = grid.getCell(gx, gz);
      if (c) {
        c.isDeepChasm = false;
        c.surface = 'none';
      }
    }
  }

  // === PRE-SEEDED GREYBOX ELEMENTAL TEST ZONES ===
  // Zone 1: Natural pond + vine cluster so player can test Water+Wood & Wood+Fire immediately
  grid.paintSurfaceCircle(-8.5, 31.5, 2.8, 'water', 0);
  grid.paintSurfaceCircle(8.0, 27.5, 2.2, 'vines', 0);

  // Zone 2: Practice metal stakes + mud patch on north bank so player & companions trigger Quench/Kiln combos!
  grid.paintSurfaceCircle(-6.5, 3.0, 1.4, 'metal_stake', 0);
  grid.paintSurfaceCircle(6.5, 3.0, 2.2, 'mud', 0);

  // Zone 3: Permanent water pools under outer Conduits (leaves dry center gap for Metal Stake or Water relay!)
  grid.paintSurfaceCircle(-9.0, -15.0, 3.0, 'water', 0);
  grid.paintSurfaceCircle(9.0, -15.0, 3.0, 'water', 0);

  // Zone 4: Boss Arena — 2 water troughs + 2 pre-planted metal clusters
  grid.paintSurfaceCircle(-8.5, -32.0, 2.8, 'water', 0);
  grid.paintSurfaceCircle(8.5, -32.0, 2.8, 'water', 0);
  grid.paintSurfaceCircle(-8.0, -37.0, 1.4, 'metal_stake', 0);
  grid.paintSurfaceCircle(8.0, -37.0, 1.4, 'metal_stake', 0);

  // === SURVIVAL PROPS ===
  // 1. Campfire pits (Zone 1 unlit right in front of spawn to teach Fire + warming + fruit roasting; Zone 3 safe camp)
  const campSpecs: Array<[string, number, number, boolean]> = [
    ['camp_z1', -2.5, 34.0, false],
    ['camp_z3', -15.5, -7.5, true],
  ];
  const campfires: CampfireEntity[] = campSpecs.map(([id, x, z, lit]) => {
    const c = createCampfireProp();
    c.group.position.set(x, 0, z);
    c.flame.visible = lit;
    c.light.intensity = lit ? 2.6 : 0;
    root.add(c.group);
    return { id, x, z, lit, ...c };
  });

  // 2. Withered Wild Fruit Trees (cast Water -> blooms fruits -> F to harvest -> stand near Campfire to roast!)
  const treeSpecs: Array<[string, number, number]> = [
    ['tree_z1', 5.5, 34.5],
    ['tree_z2', -14.0, 1.0],
    ['tree_z3', 14.5, -7.5],
  ];
  const fruitTrees: FruitTreeEntity[] = treeSpecs.map(([id, x, z]) => {
    const t = createFruitTreeProp();
    t.group.position.set(x, 0, z);
    root.add(t.group);
    grid.setBlockedRect(x - 0.5, x + 0.5, z - 0.5, z + 0.5, true);
    return { id, x, z, bloomed: false, fruitsAvailable: 0, regrowTimer: 0, ...t };
  });

  // 3. Miasma Vents in Zone 3 (blow with Wind or permanently plug with Earth!)
  const ventSpecs: Array<[string, number, number]> = [
    ['vent_west', -4.5, -9.5],
    ['vent_east', 4.5, -9.5],
  ];
  const miasmaVents: MiasmaVentEntity[] = ventSpecs.map(([id, x, z]) => {
    const v = createMiasmaVentProp();
    v.group.position.set(x, 0, z);
    root.add(v.group);
    // Initial miasma cloud
    grid.paintSurfaceCircle(x, z, 2.8, 'none', 0, 'miasma', 15);
    return { id, x, z, plugged: false, emitAccum: 0, ...v };
  });

  // === PROGRESSIVE ELEMENTAL AWAKENING OBELISKS ===
  // Player starts with Wood + Fire. Obelisks naturally guide Water -> Earth -> Metal -> Wind -> Lightning!
  const obeliskSpecs: Array<[string, ElementType, number, number, string]> = [
    ['obelisk_water', 'water', -7.5, 34.5, '觉醒石碑 · 水(甘霖)'],
    ['obelisk_earth', 'earth', -11.5, 15.0, '觉醒石碑 · 土(岩脉)'],
    ['obelisk_metal', 'metal', 10.5, 1.5, '觉醒石碑 · 金(青铜桩)'],
    ['obelisk_wind', 'wind', -11.0, -9.5, '觉醒石碑 · 风(御风势)'],
    ['obelisk_lightning', 'lightning', 11.5, -10.0, '觉醒石碑 · 雷(引雷势)'],
  ];
  const obelisks: ObeliskEntity[] = obeliskSpecs.map(([id, element, x, z, labelZh]) => {
    const col = ABILITIES[element].color;
    const o = createAwakeningObelisk(col);
    o.group.position.set(x, 0, z);
    root.add(o.group);
    return { id, element, x, z, unlocked: false, labelZh, ...o };
  });

  // === OBSTACLES & PUZZLE GATES ===
  // 1. Bramble Barrier (Zone 1 -> Zone 2, burn with Fire!)
  const brambleMesh = createBrambleWall(8.0);
  brambleMesh.position.set(0, 0, 20.1);
  root.add(brambleMesh);
  grid.setBlockedRect(-4.1, 4.1, 19.3, 20.9, true);
  const brambles: BrambleEntity[] = [
    {
      id: 'bramble_gate',
      x: 0,
      z: 20.1,
      minX: -4.1,
      maxX: 4.1,
      minZ: 19.3,
      maxZ: 20.9,
      intact: true,
      mesh: brambleMesh,
    },
  ];

  // 2. Three Ancient Conduits in Zone 3 (connect with Metal Stakes / Water + strike with Lightning!)
  const conduitSpecs: Array<[string, number, number]> = [
    ['conduit_w', -9.0, -15.0],
    ['conduit_c', 0.0, -18.5],
    ['conduit_e', 9.0, -15.0],
  ];
  const conduits: ConduitEntity[] = conduitSpecs.map(([id, x, z]) => {
    const c = createLightningConduit();
    c.group.position.set(x, 0, z);
    root.add(c.group);
    return { id, x, z, chargeTimer: 0, locked: false, ...c };
  });

  // 3. Boss Crucible Seal Gate (Zone 3 -> Zone 4)
  const gateBuild = createSealedGate(9.6);
  gateBuild.group.position.set(0, 0, -24.0);
  root.add(gateBuild.group);
  grid.setBlockedRect(-4.9, 4.9, -24.8, -23.2, true);
  const crucibleGate: GateEntity = {
    id: 'crucible_seal_gate',
    x: 0,
    z: -24.0,
    minX: -4.9,
    maxX: 4.9,
    minZ: -24.8,
    maxZ: -23.2,
    open: false,
    openProgress: 0,
    ...gateBuild,
  };

  return {
    root,
    campfires,
    fruitTrees,
    miasmaVents,
    obelisks,
    brambles,
    conduits,
    crucibleGate,
    chasmWaterMesh,
  };
}

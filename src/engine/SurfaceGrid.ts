import {
  ChainPreviewResult,
  CloudType,
  ElementType,
  ReactionEvent,
  ReactionType,
  SurfaceCell,
  SurfaceType,
} from '../types/game';
import { REACTION_META, resolveSurfaceInteraction } from './ElementalRules';

interface PendingWaveCell {
  gx: number;
  gz: number;
  delay: number;
  kind: 'wildfire' | 'quench_chain';
  explosionId: number;
}

export interface PointTarget {
  x: number;
  z: number;
  radius?: number;
}

export interface ConstructSnapshot {
  id: number;
  type: 'metal_stake' | 'earth_pillar' | 'hearth_lantern' | 'spirit_spring';
  x: number;
  z: number;
  redHot: boolean;
  effectRadius: number;
}

export interface ApplyElementResult {
  explosionId: number;
  events: ReactionEvent[];
  affectedCells: SurfaceCell[];
  electrifiedCells: SurfaceCell[];
  electrifiedConstructIds: number[];
  quenchCells: SurfaceCell[];
  kilnCells: SurfaceCell[];
  woodGrownCells: SurfaceCell[];
}

const NEIGHBORS_8: ReadonlyArray<[number, number]> = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];

const NEIGHBORS_4: ReadonlyArray<[number, number]> = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];

export class SurfaceGrid {
  public readonly width: number;
  public readonly height: number;
  public readonly cellSize: number;
  public readonly originX: number;
  public readonly originZ: number;
  public readonly cells: SurfaceCell[];
  public dirty = true;

  private pendingWaves: PendingWaveCell[] = [];
  private nextExplosionId = 1;

  constructor(width = 80, height = 96, cellSize = 1.0) {
    this.width = width;
    this.height = height;
    this.cellSize = cellSize;
    this.originX = -(width * cellSize) / 2;
    this.originZ = -(height * cellSize) / 2;

    this.cells = new Array<SurfaceCell>(width * height);
    for (let gz = 0; gz < height; gz++) {
      for (let gx = 0; gx < width; gx++) {
        this.cells[gz * width + gx] = {
          gx,
          gz,
          isDeepChasm: false,
          isBlocked: false,
          surface: 'none',
          surfaceTimer: 0,
          cloud: 'none',
          cloudTimer: 0,
        };
      }
    }
  }

  public allocExplosionId(): number {
    return this.nextExplosionId++;
  }

  public inBounds(gx: number, gz: number): boolean {
    return gx >= 0 && gx < this.width && gz >= 0 && gz < this.height;
  }

  public getCell(gx: number, gz: number): SurfaceCell | null {
    if (!this.inBounds(gx, gz)) return null;
    return this.cells[gz * this.width + gx];
  }

  public worldToGrid(wx: number, wz: number): { gx: number; gz: number } {
    return {
      gx: Math.floor((wx - this.originX) / this.cellSize),
      gz: Math.floor((wz - this.originZ) / this.cellSize),
    };
  }

  public gridToWorld(gx: number, gz: number): { x: number; z: number } {
    return {
      x: this.originX + (gx + 0.5) * this.cellSize,
      z: this.originZ + (gz + 0.5) * this.cellSize,
    };
  }

  public getCellAtWorld(wx: number, wz: number): SurfaceCell | null {
    const { gx, gz } = this.worldToGrid(wx, wz);
    return this.getCell(gx, gz);
  }

  public setBlockedRect(minX: number, maxX: number, minZ: number, maxZ: number, blocked = true): void {
    const start = this.worldToGrid(minX, minZ);
    const end = this.worldToGrid(maxX, maxZ);
    for (let gz = Math.max(0, start.gz); gz <= Math.min(this.height - 1, end.gz); gz++) {
      for (let gx = Math.max(0, start.gx); gx <= Math.min(this.width - 1, end.gx); gx++) {
        const cell = this.cells[gz * this.width + gx];
        cell.isBlocked = blocked;
        if (blocked && !cell.isDeepChasm) {
          cell.surface = 'none';
          cell.surfaceTimer = 0;
        }
      }
    }
    this.dirty = true;
  }

  public setDeepChasmRect(minX: number, maxX: number, minZ: number, maxZ: number): void {
    const start = this.worldToGrid(minX, minZ);
    const end = this.worldToGrid(maxX, maxZ);
    for (let gz = Math.max(0, start.gz); gz <= Math.min(this.height - 1, end.gz); gz++) {
      for (let gx = Math.max(0, start.gx); gx <= Math.min(this.width - 1, end.gx); gx++) {
        const cell = this.cells[gz * this.width + gx];
        cell.isDeepChasm = true;
        cell.surface = 'water';
        cell.surfaceTimer = 0;
      }
    }
    this.dirty = true;
  }

  public paintSurfaceCircle(
    wx: number,
    wz: number,
    radius: number,
    surface: SurfaceType,
    duration = 0,
    cloud: CloudType = 'none',
    cloudDuration = 0
  ): void {
    const center = this.worldToGrid(wx, wz);
    const rCells = Math.ceil(radius / this.cellSize);
    for (let dz = -rCells; dz <= rCells; dz++) {
      for (let dx = -rCells; dx <= rCells; dx++) {
        const gx = center.gx + dx;
        const gz = center.gz + dz;
        const cell = this.getCell(gx, gz);
        if (!cell || cell.isBlocked) continue;
        const pos = this.gridToWorld(gx, gz);
        if (Math.hypot(pos.x - wx, pos.z - wz) <= radius) {
          if (surface !== 'none' || !cell.isDeepChasm) {
            cell.surface = surface;
            cell.surfaceTimer = duration;
          }
          if (cloud !== 'none') {
            cell.cloud = cloud;
            cell.cloudTimer = cloudDuration;
          }
        }
      }
    }
    this.dirty = true;
  }

  public paintSurfaceRect(
    minX: number,
    maxX: number,
    minZ: number,
    maxZ: number,
    surface: SurfaceType,
    duration = 0
  ): void {
    const start = this.worldToGrid(minX, minZ);
    const end = this.worldToGrid(maxX, maxZ);
    for (let gz = Math.max(0, start.gz); gz <= Math.min(this.height - 1, end.gz); gz++) {
      for (let gx = Math.max(0, start.gx); gx <= Math.min(this.width - 1, end.gx); gx++) {
        const cell = this.cells[gz * this.width + gx];
        if (cell.isBlocked) continue;
        cell.surface = surface;
        cell.surfaceTimer = duration;
      }
    }
    this.dirty = true;
  }

  public isWalkable(wx: number, wz: number, actorRadius = 0.35): boolean {
    const samples: ReadonlyArray<[number, number]> = [
      [wx, wz],
      [wx + actorRadius, wz],
      [wx - actorRadius, wz],
      [wx, wz + actorRadius],
      [wx, wz - actorRadius],
    ];

    for (const [sx, sz] of samples) {
      const cell = this.getCellAtWorld(sx, sz);
      if (!cell || cell.isBlocked) return false;
      if (
        cell.isDeepChasm &&
        cell.surface !== 'overgrown_wood' &&
        cell.surface !== 'kiln_stone'
      ) {
        return false;
      }
    }
    return true;
  }

  public hasHardObstacleNear(wx: number, wz: number, radius = 1.1): boolean {
    const center = this.worldToGrid(wx, wz);
    const r = Math.ceil(radius);
    for (let dz = -r; dz <= r; dz++) {
      for (let dx = -r; dx <= r; dx++) {
        const c = this.getCell(center.gx + dx, center.gz + dz);
        if (c && (c.isBlocked || c.surface === 'kiln_stone')) return true;
      }
    }
    return false;
  }

  private isInsulatedByPillar(
    wx: number,
    wz: number,
    constructs: ReadonlyArray<ConstructSnapshot>
  ): boolean {
    for (const c of constructs) {
      if (c.type === 'earth_pillar' && Math.hypot(c.x - wx, c.z - wz) <= 1.5) {
        return true;
      }
    }
    return false;
  }

  /**
   * Vector wind cloud transport (GDD 7.4): pushes steam/miasma/heatwave clouds along (dirX, dirZ).
   */
  public pushCloudsAlongVector(
    wx: number,
    wz: number,
    radius: number,
    dirX: number,
    dirZ: number,
    shiftCells = 3
  ): number {
    const len = Math.max(0.01, Math.hypot(dirX, dirZ));
    const sx = Math.round((dirX / len) * shiftCells);
    const sz = Math.round((dirZ / len) * shiftCells);
    if (sx === 0 && sz === 0) return 0;

    const center = this.worldToGrid(wx, wz);
    const rCells = Math.ceil(radius / this.cellSize);
    const moving: Array<{ gx: number; gz: number; cloud: CloudType; timer: number }> = [];

    for (let dz = -rCells; dz <= rCells; dz++) {
      for (let dx = -rCells; dx <= rCells; dx++) {
        const cell = this.getCell(center.gx + dx, center.gz + dz);
        if (!cell || cell.cloud === 'none') continue;
        const pos = this.gridToWorld(cell.gx, cell.gz);
        if (Math.hypot(pos.x - wx, pos.z - wz) > radius) continue;
        moving.push({ gx: cell.gx, gz: cell.gz, cloud: cell.cloud, timer: cell.cloudTimer });
        cell.cloud = 'none';
        cell.cloudTimer = 0;
      }
    }

    for (const m of moving) {
      const dest = this.getCell(m.gx + sx, m.gz + sz);
      if (dest && !dest.isBlocked) {
        dest.cloud = m.cloud;
        dest.cloudTimer = Math.max(4, m.timer);
      }
    }

    if (moving.length > 0) this.dirty = true;
    return moving.length;
  }

  public applyElement(
    wx: number,
    wz: number,
    radius: number,
    element: ElementType,
    constructs: ReadonlyArray<ConstructSnapshot> = [],
    windDir?: { x: number; z: number }
  ): ApplyElementResult {
    const explosionId = this.allocExplosionId();
    const center = this.worldToGrid(wx, wz);
    const rCells = Math.ceil(radius / this.cellSize);

    const affectedCells: SurfaceCell[] = [];
    const electrifiedCells: SurfaceCell[] = [];
    const electrifiedConstructIds: number[] = [];
    const quenchCells: SurfaceCell[] = [];
    const kilnCells: SurfaceCell[] = [];
    const woodGrownCells: SurfaceCell[] = [];
    const events: ReactionEvent[] = [];

    const reactionCounts = new Map<ReactionType, number>();
    let bestBonusDamage = 0;

    const wildfireSeeds: SurfaceCell[] = [];
    const overgrowthSeeds: SurfaceCell[] = [];
    const lightningSeeds: SurfaceCell[] = [];
    const quenchSeeds: SurfaceCell[] = [];
    const bellowsSeeds: SurfaceCell[] = [];

    if (element === 'wind' && windDir) {
      this.pushCloudsAlongVector(wx, wz, radius, windDir.x, windDir.z, 3);
    }

    for (let dz = -rCells; dz <= rCells; dz++) {
      for (let dx = -rCells; dx <= rCells; dx++) {
        const gx = center.gx + dx;
        const gz = center.gz + dz;
        const cell = this.getCell(gx, gz);
        if (!cell || cell.isBlocked) continue;

        const pos = this.gridToWorld(gx, gz);
        if (Math.hypot(pos.x - wx, pos.z - wz) > radius) continue;

        // Earth pillars insulate cells right at their base against lightning!
        if (element === 'lightning' && this.isInsulatedByPillar(pos.x, pos.z, constructs)) {
          continue;
        }

        const outcome = resolveSurfaceInteraction(
          cell.surface,
          cell.cloud,
          element,
          cell.isDeepChasm
        );

        cell.surface = outcome.newSurface;
        cell.surfaceTimer = outcome.surfaceDuration;
        cell.cloud = outcome.newCloud;
        cell.cloudTimer = outcome.cloudDuration;
        affectedCells.push(cell);

        if (
          outcome.newSurface === 'electrified_water' ||
          outcome.newCloud === 'electrified_steam'
        ) {
          electrifiedCells.push(cell);
        }
        if (outcome.reaction === 'quench_explosion') quenchCells.push(cell);
        if (outcome.reaction === 'kiln_petrify') kilnCells.push(cell);
        if (outcome.newSurface === 'overgrown_wood') woodGrownCells.push(cell);

        if (outcome.reaction) {
          reactionCounts.set(outcome.reaction, (reactionCounts.get(outcome.reaction) ?? 0) + 1);
          bestBonusDamage = Math.max(bestBonusDamage, outcome.bonusDamage);
        }

        if (outcome.chainPropagate === 'wildfire') wildfireSeeds.push(cell);
        else if (outcome.chainPropagate === 'overgrowth') overgrowthSeeds.push(cell);
        else if (outcome.chainPropagate === 'conduct_lightning') lightningSeeds.push(cell);
        else if (outcome.chainPropagate === 'quench_chain') quenchSeeds.push(cell);
        else if (outcome.chainPropagate === 'bellows_spread') bellowsSeeds.push(cell);
      }
    }

    // Check if lightning directly hit a Bronze Metal Stake Construct to seed conduction!
    const seedStakeIds = new Set<number>();
    if (element === 'lightning') {
      for (const c of constructs) {
        if (c.type === 'metal_stake' && Math.hypot(c.x - wx, c.z - wz) <= radius + 0.9) {
          seedStakeIds.add(c.id);
          electrifiedConstructIds.push(c.id);
          const stakeCell = this.getCellAtWorld(c.x, c.z);
          if (stakeCell) lightningSeeds.push(stakeCell);
        }
      }
    }

    // 1. Instant 3D Conductive Lightning Network (Water + Steam + Bronze Metal Stakes; blocked by Earth Pillars!)
    if (lightningSeeds.length > 0 || seedStakeIds.size > 0) {
      const { conductedCells, reachedStakeIds } = this.propagateLightning3D(
        lightningSeeds,
        seedStakeIds,
        constructs,
        240
      );
      for (const c of conductedCells) {
        electrifiedCells.push(c);
        affectedCells.push(c);
      }
      for (const sid of reachedStakeIds) {
        if (!electrifiedConstructIds.includes(sid)) electrifiedConstructIds.push(sid);
      }
      if (conductedCells.length > 0 || reachedStakeIds.length > 0) {
        reactionCounts.set(
          'electro_conduction',
          (reactionCounts.get('electro_conduction') ?? 0) +
            conductedCells.length +
            reachedStakeIds.length * 4
        );
        bestBonusDamage = Math.max(bestBonusDamage, 36);
      }
    }

    // 2. Water + Wood Overgrowth vine bridge spread
    if (overgrowthSeeds.length > 0) {
      const grown = this.propagateOvergrowth(overgrowthSeeds, 26);
      for (const c of grown) {
        woodGrownCells.push(c);
        affectedCells.push(c);
      }
      if (grown.length > 0) {
        reactionCounts.set('overgrowth', (reactionCounts.get('overgrowth') ?? 0) + grown.length);
      }
    }

    // 3. Staggered Wildfire cascade (shares explosionId for anti-overlap dedup)
    if (wildfireSeeds.length > 0) {
      const queued = this.scheduleWildfireWave(wildfireSeeds, explosionId, 180);
      if (queued > 0) {
        reactionCounts.set('wildfire', (reactionCounts.get('wildfire') ?? 0) + queued);
      }
    }

    // 4. Staggered Quench wave across lava
    if (quenchSeeds.length > 0) {
      const queued = this.scheduleQuenchWave(quenchSeeds, explosionId, 80);
      if (queued > 0) {
        reactionCounts.set(
          'quench_explosion',
          (reactionCounts.get('quench_explosion') ?? 0) + queued
        );
      }
    }

    // 5. Wind Bellows Flare: spreads fire downwind into Flame Heatwave Clouds!
    if (bellowsSeeds.length > 0) {
      const expanded = this.expandBellowsFire(bellowsSeeds, windDir, 44);
      for (const c of expanded) affectedCells.push(c);
      if (expanded.length > 0) {
        reactionCounts.set(
          'bellows_flare',
          (reactionCounts.get('bellows_flare') ?? 0) + expanded.length
        );
      }
    }

    for (const [type, count] of reactionCounts.entries()) {
      const meta = REACTION_META[type];
      events.push({
        explosionId,
        type,
        gx: center.gx,
        gz: center.gz,
        worldX: wx,
        worldZ: wz,
        damage: Math.max(bestBonusDamage, type === 'quench_explosion' ? 58 : 30),
        toughnessDamage: meta.toughnessDamage,
        radius: Math.min(8.2, radius + Math.sqrt(count) * 0.5),
        chainCount: count,
        labelZh: meta.labelZh,
        color: meta.color,
      });
    }

    this.dirty = true;
    return {
      explosionId,
      events,
      affectedCells,
      electrifiedCells,
      electrifiedConstructIds,
      quenchCells,
      kilnCells,
      woodGrownCells,
    };
  }

  private isCellConductor(
    cell: SurfaceCell,
    constructs: ReadonlyArray<ConstructSnapshot>
  ): boolean {
    if (cell.isBlocked || cell.surface === 'kiln_stone') return false;
    const p = this.gridToWorld(cell.gx, cell.gz);
    if (this.isInsulatedByPillar(p.x, p.z, constructs)) return false;
    return (
      cell.surface === 'water' ||
      cell.surface === 'electrified_water' ||
      cell.cloud === 'steam' ||
      cell.cloud === 'electrified_steam'
    );
  }

  private propagateLightning3D(
    seedCells: SurfaceCell[],
    seedStakeIds: Set<number>,
    constructs: ReadonlyArray<ConstructSnapshot>,
    maxCells: number
  ): { conductedCells: SurfaceCell[]; reachedStakeIds: number[] } {
    const visitedCells = new Set<number>();
    const visitedStakes = new Set<number>(seedStakeIds);
    const cellQueue: SurfaceCell[] = [];
    const stakeQueue: ConstructSnapshot[] = [];
    const conductedCells: SurfaceCell[] = [];

    const stakes = constructs.filter((c) => c.type === 'metal_stake');
    for (const s of seedCells) {
      visitedCells.add(s.gz * this.width + s.gx);
      cellQueue.push(s);
    }
    for (const st of stakes) {
      if (seedStakeIds.has(st.id)) stakeQueue.push(st);
    }

    const enqueueConductorsNear = (wx: number, wz: number, reach: number) => {
      const c = this.worldToGrid(wx, wz);
      const r = Math.ceil(reach);
      for (let dz = -r; dz <= r; dz++) {
        for (let dx = -r; dx <= r; dx++) {
          const next = this.getCell(c.gx + dx, c.gz + dz);
          if (!next) continue;
          const idx = next.gz * this.width + next.gx;
          if (visitedCells.has(idx)) continue;
          const p = this.gridToWorld(next.gx, next.gz);
          if (Math.hypot(p.x - wx, p.z - wz) > reach) continue;
          if (!this.isCellConductor(next, constructs)) continue;
          visitedCells.add(idx);
          if (next.surface === 'water' || next.surface === 'electrified_water') {
            next.surface = 'electrified_water';
            next.surfaceTimer = 4.5;
          }
          if (next.cloud === 'steam' || next.cloud === 'electrified_steam') {
            next.cloud = 'electrified_steam';
            next.cloudTimer = 4.5;
          }
          conductedCells.push(next);
          cellQueue.push(next);
        }
      }
      // Also chain to any Metal Stake within reach!
      for (const other of stakes) {
        if (visitedStakes.has(other.id)) continue;
        if (Math.hypot(other.x - wx, other.z - wz) <= reach + 0.5) {
          visitedStakes.add(other.id);
          stakeQueue.push(other);
        }
      }
    };

    let cHead = 0;
    let sHead = 0;
    while (
      (cHead < cellQueue.length || sHead < stakeQueue.length) &&
      conductedCells.length < maxCells
    ) {
      while (sHead < stakeQueue.length) {
        const st = stakeQueue[sHead++];
        enqueueConductorsNear(st.x, st.z, st.effectRadius);
      }
      if (cHead < cellQueue.length) {
        const curr = cellQueue[cHead++];
        const currWorld = this.gridToWorld(curr.gx, curr.gz);

        // Bridge from wet/steam cell to nearby Bronze Metal Stakes!
        for (const st of stakes) {
          if (visitedStakes.has(st.id)) continue;
          if (Math.hypot(st.x - currWorld.x, st.z - currWorld.z) <= st.effectRadius) {
            visitedStakes.add(st.id);
            stakeQueue.push(st);
          }
        }

        for (const [dx, dz] of NEIGHBORS_8) {
          const nx = curr.gx + dx;
          const nz = curr.gz + dz;
          if (!this.inBounds(nx, nz)) continue;
          const nIdx = nz * this.width + nx;
          if (visitedCells.has(nIdx)) continue;
          const next = this.cells[nIdx];
          if (!this.isCellConductor(next, constructs)) continue;

          visitedCells.add(nIdx);
          if (next.surface === 'water' || next.surface === 'electrified_water') {
            next.surface = 'electrified_water';
            next.surfaceTimer = 4.5;
          }
          if (next.cloud === 'steam' || next.cloud === 'electrified_steam') {
            next.cloud = 'electrified_steam';
            next.cloudTimer = 4.5;
          }
          conductedCells.push(next);
          cellQueue.push(next);
        }
      }
    }

    return { conductedCells, reachedStakeIds: Array.from(visitedStakes) };
  }

  private propagateOvergrowth(seeds: SurfaceCell[], maxCells: number): SurfaceCell[] {
    const visited = new Set<number>();
    const queue: Array<{ cell: SurfaceCell; depth: number }> = [];
    const grown: SurfaceCell[] = [];

    for (const s of seeds) {
      visited.add(s.gz * this.width + s.gx);
      queue.push({ cell: s, depth: 0 });
    }

    let head = 0;
    while (head < queue.length && grown.length < maxCells) {
      const { cell, depth } = queue[head++];
      if (depth >= 2) continue;
      for (const [dx, dz] of NEIGHBORS_4) {
        const nx = cell.gx + dx;
        const nz = cell.gz + dz;
        if (!this.inBounds(nx, nz)) continue;
        const nIdx = nz * this.width + nx;
        if (visited.has(nIdx)) continue;
        const next = this.cells[nIdx];
        if (next.isBlocked) continue;
        if (
          next.surface !== 'vines' &&
          next.surface !== 'water' &&
          next.surface !== 'electrified_water'
        ) {
          continue;
        }
        visited.add(nIdx);
        next.surface = 'overgrown_wood';
        next.surfaceTimer = next.isDeepChasm ? 36 : 16;
        grown.push(next);
        queue.push({ cell: next, depth: depth + 1 });
      }
    }
    return grown;
  }

  private scheduleWildfireWave(
    seeds: SurfaceCell[],
    explosionId: number,
    maxCells: number
  ): number {
    const visited = new Set<number>();
    const queue: Array<{ cell: SurfaceCell; dist: number }> = [];
    for (const s of seeds) {
      visited.add(s.gz * this.width + s.gx);
      queue.push({ cell: s, dist: 0 });
    }
    let count = 0;
    let head = 0;
    while (head < queue.length && count < maxCells) {
      const { cell, dist } = queue[head++];
      for (const [dx, dz] of NEIGHBORS_8) {
        const nx = cell.gx + dx;
        const nz = cell.gz + dz;
        if (!this.inBounds(nx, nz)) continue;
        const nIdx = nz * this.width + nx;
        if (visited.has(nIdx)) continue;
        const next = this.cells[nIdx];
        if (next.isBlocked) continue;
        if (next.surface !== 'vines' && next.surface !== 'overgrown_wood') continue;

        visited.add(nIdx);
        this.pendingWaves.push({
          gx: nx,
          gz: nz,
          delay: (dist + 1) * 0.06,
          kind: 'wildfire',
          explosionId,
        });
        queue.push({ cell: next, dist: dist + 1 });
        count++;
      }
    }
    return count;
  }

  private scheduleQuenchWave(
    seeds: SurfaceCell[],
    explosionId: number,
    maxCells: number
  ): number {
    const visited = new Set<number>();
    const queue: Array<{ cell: SurfaceCell; dist: number }> = [];
    for (const s of seeds) {
      visited.add(s.gz * this.width + s.gx);
      queue.push({ cell: s, dist: 0 });
    }
    let count = 0;
    let head = 0;
    while (head < queue.length && count < maxCells) {
      const { cell, dist } = queue[head++];
      for (const [dx, dz] of NEIGHBORS_8) {
        const nx = cell.gx + dx;
        const nz = cell.gz + dz;
        if (!this.inBounds(nx, nz)) continue;
        const nIdx = nz * this.width + nx;
        if (visited.has(nIdx)) continue;
        const next = this.cells[nIdx];
        if (next.isBlocked || next.surface !== 'molten_lava') continue;

        visited.add(nIdx);
        this.pendingWaves.push({
          gx: nx,
          gz: nz,
          delay: (dist + 1) * 0.04,
          kind: 'quench_chain',
          explosionId,
        });
        queue.push({ cell: next, dist: dist + 1 });
        count++;
      }
    }
    return count;
  }

  private expandBellowsFire(
    seeds: SurfaceCell[],
    windDir: { x: number; z: number } | undefined,
    maxCells: number
  ): SurfaceCell[] {
    const added: SurfaceCell[] = [];
    const wx = windDir ? Math.round(windDir.x / Math.max(0.1, Math.hypot(windDir.x, windDir.z))) : 0;
    const wz = windDir ? Math.round(windDir.z / Math.max(0.1, Math.hypot(windDir.x, windDir.z))) : -1;

    for (const s of seeds) {
      // Spread both around and extra step downwind as Flame Heatwave Cloud!
      const offsets: Array<[number, number]> = [
        ...NEIGHBORS_4,
        [wx * 2, wz * 2],
        [wx * 2 + wz, wz * 2 - wx],
        [wx * 2 - wz, wz * 2 + wx],
      ];
      for (const [dx, dz] of offsets) {
        if (added.length >= maxCells) return added;
        const next = this.getCell(s.gx + dx, s.gz + dz);
        if (!next || next.isBlocked || next.isDeepChasm) continue;
        if (next.surface === 'none' || next.surface === 'vines' || next.surface === 'overgrown_wood') {
          next.surface = 'fire';
          next.surfaceTimer = 8.0;
          next.cloud = 'heatwave';
          next.cloudTimer = 5.0;
          added.push(next);
        }
      }
    }
    return added;
  }

  public update(dt: number): { waveEvents: ReactionEvent[]; triggeredCells: SurfaceCell[] } {
    const waveEvents: ReactionEvent[] = [];
    const triggeredCells: SurfaceCell[] = [];

    if (this.pendingWaves.length > 0) {
      const remaining: PendingWaveCell[] = [];
      let wildfireCount = 0;
      let quenchCount = 0;
      let sampleCell: SurfaceCell | null = null;
      let sharedExplosionId = 0;

      for (const w of this.pendingWaves) {
        w.delay -= dt;
        if (w.delay <= 0) {
          const cell = this.getCell(w.gx, w.gz);
          if (!cell || cell.isBlocked) continue;
          if (w.kind === 'wildfire' && (cell.surface === 'vines' || cell.surface === 'overgrown_wood')) {
            cell.surface = cell.isDeepChasm ? 'water' : 'fire';
            cell.surfaceTimer = cell.isDeepChasm ? 0 : 8.5;
            triggeredCells.push(cell);
            sampleCell = cell;
            sharedExplosionId = w.explosionId;
            wildfireCount++;
            this.dirty = true;
          } else if (w.kind === 'quench_chain' && cell.surface === 'molten_lava') {
            cell.surface = 'kiln_stone';
            cell.surfaceTimer = 16;
            cell.cloud = 'steam';
            cell.cloudTimer = 8.5;
            triggeredCells.push(cell);
            sampleCell = cell;
            sharedExplosionId = w.explosionId;
            quenchCount++;
            this.dirty = true;
          }
        } else {
          remaining.push(w);
        }
      }
      this.pendingWaves = remaining;

      if (sampleCell && (wildfireCount > 0 || quenchCount > 0)) {
        const pos = this.gridToWorld(sampleCell.gx, sampleCell.gz);
        const type: ReactionType = quenchCount > 0 ? 'quench_explosion' : 'wildfire';
        const meta = REACTION_META[type];
        waveEvents.push({
          explosionId: sharedExplosionId || this.allocExplosionId(),
          type,
          gx: sampleCell.gx,
          gz: sampleCell.gz,
          worldX: pos.x,
          worldZ: pos.z,
          damage: type === 'quench_explosion' ? 50 : 32,
          toughnessDamage: meta.toughnessDamage,
          radius: type === 'quench_explosion' ? 3.6 : 2.6,
          chainCount: wildfireCount + quenchCount,
          labelZh: meta.labelZh,
          color: meta.color,
        });
      }
    }

    for (let i = 0; i < this.cells.length; i++) {
      const c = this.cells[i];
      if (c.surface !== 'none' && c.surfaceTimer > 0) {
        c.surfaceTimer -= dt;
        if (c.surfaceTimer <= 0) {
          if (c.isDeepChasm) {
            c.surface = 'water';
            c.surfaceTimer = 0;
          } else if (c.surface === 'molten_lava') {
            c.surface = 'kiln_stone';
            c.surfaceTimer = 10;
          } else if (c.surface === 'electrified_water') {
            c.surface = 'water';
            c.surfaceTimer = 8;
          } else {
            c.surface = 'none';
            c.surfaceTimer = 0;
          }
          this.dirty = true;
        }
      }

      if (c.cloud !== 'none' && c.cloudTimer > 0) {
        c.cloudTimer -= dt;
        if (c.cloudTimer <= 0) {
          c.cloud = 'none';
          c.cloudTimer = 0;
          this.dirty = true;
        }
      }
    }

    return { waveEvents, triggeredCells };
  }

  public flushPendingWaves(): { waveEvents: ReactionEvent[]; triggeredCells: SurfaceCell[] } {
    const waveEvents: ReactionEvent[] = [];
    const triggeredCells: SurfaceCell[] = [];
    let guard = 0;
    while (this.pendingWaves.length > 0 && guard < 40) {
      const step = this.update(0.25);
      waveEvents.push(...step.waveEvents);
      triggeredCells.push(...step.triggeredCells);
      guard++;
    }
    return { waveEvents, triggeredCells };
  }

  public previewElement(
    wx: number,
    wz: number,
    radius: number,
    element: ElementType,
    targets: ReadonlyArray<PointTarget> = [],
    conduits: ReadonlyArray<PointTarget> = [],
    constructs: ReadonlyArray<ConstructSnapshot> = []
  ): ChainPreviewResult {
    const center = this.worldToGrid(wx, wz);
    const rCells = Math.ceil(radius / this.cellSize);

    const previewMap = new Map<
      number,
      {
        gx: number;
        gz: number;
        kind: 'impact' | 'chain' | 'bridge' | 'conduct' | 'quench' | 'wind';
      }
    >();
    const reactionsSet = new Set<ReactionType>();

    const wildfireQueue: SurfaceCell[] = [];
    const lightningQueue: SurfaceCell[] = [];

    // Check Construct preview interactions (Red-Hot Metal Stake Quench or Metal Stake Superheat)
    for (const c of constructs) {
      if (c.type === 'metal_stake' && Math.hypot(c.x - wx, c.z - wz) <= radius + 1.0) {
        if (element === 'water' && c.redHot) {
          reactionsSet.add('quench_explosion');
          const cg = this.worldToGrid(c.x, c.z);
          previewMap.set(cg.gz * this.width + cg.gx, { gx: cg.gx, gz: cg.gz, kind: 'quench' });
        } else if (element === 'fire') {
          reactionsSet.add('superheat_metal');
        } else if (element === 'lightning') {
          reactionsSet.add('electro_conduction');
          const cg = this.worldToGrid(c.x, c.z);
          const sc = this.getCell(cg.gx, cg.gz);
          if (sc) lightningQueue.push(sc);
        }
      }
    }

    for (let dz = -rCells; dz <= rCells; dz++) {
      for (let dx = -rCells; dx <= rCells; dx++) {
        const gx = center.gx + dx;
        const gz = center.gz + dz;
        const cell = this.getCell(gx, gz);
        if (!cell || cell.isBlocked) continue;
        const pos = this.gridToWorld(gx, gz);
        if (Math.hypot(pos.x - wx, pos.z - wz) > radius) continue;

        const outcome = resolveSurfaceInteraction(
          cell.surface,
          cell.cloud,
          element,
          cell.isDeepChasm
        );

        const idx = gz * this.width + gx;
        let kind: 'impact' | 'chain' | 'bridge' | 'conduct' | 'quench' | 'wind' = 'impact';
        if (outcome.reaction === 'quench_explosion') kind = 'quench';
        else if (outcome.newSurface === 'overgrown_wood' && cell.isDeepChasm) kind = 'bridge';
        else if (outcome.chainPropagate === 'conduct_lightning') kind = 'conduct';
        else if (element === 'wind') kind = 'wind';
        else if (outcome.reaction) kind = 'chain';

        previewMap.set(idx, { gx, gz, kind });
        if (outcome.reaction) reactionsSet.add(outcome.reaction);

        if (outcome.chainPropagate === 'wildfire') wildfireQueue.push(cell);
        else if (outcome.chainPropagate === 'conduct_lightning') lightningQueue.push(cell);
      }
    }

    const visFire = new Set<number>(wildfireQueue.map((c) => c.gz * this.width + c.gx));
    let head = 0;
    while (head < wildfireQueue.length && visFire.size < 180) {
      const curr = wildfireQueue[head++];
      for (const [dx, dz] of NEIGHBORS_8) {
        const nx = curr.gx + dx;
        const nz = curr.gz + dz;
        if (!this.inBounds(nx, nz)) continue;
        const nIdx = nz * this.width + nx;
        if (visFire.has(nIdx)) continue;
        const next = this.cells[nIdx];
        if (next.isBlocked) continue;
        if (next.surface === 'vines' || next.surface === 'overgrown_wood') {
          visFire.add(nIdx);
          previewMap.set(nIdx, { gx: nx, gz: nz, kind: 'chain' });
          reactionsSet.add('wildfire');
          wildfireQueue.push(next);
        }
      }
    }

    const visBolt = new Set<number>(lightningQueue.map((c) => c.gz * this.width + c.gx));
    head = 0;
    while (head < lightningQueue.length && visBolt.size < 220) {
      const curr = lightningQueue[head++];
      for (const [dx, dz] of NEIGHBORS_8) {
        const nx = curr.gx + dx;
        const nz = curr.gz + dz;
        if (!this.inBounds(nx, nz)) continue;
        const nIdx = nz * this.width + nx;
        if (visBolt.has(nIdx)) continue;
        const next = this.cells[nIdx];
        if (!this.isCellConductor(next, constructs)) continue;
        visBolt.add(nIdx);
        previewMap.set(nIdx, { gx: nx, gz: nz, kind: 'conduct' });
        reactionsSet.add('electro_conduction');
        lightningQueue.push(next);
      }
    }

    const cells = Array.from(previewMap.values());
    const isNear = (pt: PointTarget, pad = 1.15): boolean => {
      const r = (pt.radius ?? 0.65) + pad;
      for (const c of cells) {
        const p = this.gridToWorld(c.gx, c.gz);
        if (Math.hypot(p.x - pt.x, p.z - pt.z) <= r) return true;
      }
      return false;
    };

    const estimatedTargets = targets.filter((t) => isNear(t, 0.9)).length;
    const conduitsReached =
      element === 'lightning' ? conduits.filter((c) => isNear(c, 2.0)).length : 0;

    const reactions = Array.from(reactionsSet);
    const parts: string[] = [];
    if (reactions.length > 0) {
      parts.push(reactions.map((r) => REACTION_META[r].labelZh.replace('!', '')).join(' + '));
    } else {
      parts.push('直接施法');
    }
    parts.push(`${cells.length} 格`);
    if (estimatedTargets > 0) parts.push(`命中 ${estimatedTargets} 敌`);
    if (conduitsReached > 0) parts.push(`⚡ 接通 ${conduitsReached} 雷柱`);

    return {
      cells,
      reactions,
      estimatedTargets,
      conduitsReached,
      summaryText: parts.join(' · '),
    };
  }
}

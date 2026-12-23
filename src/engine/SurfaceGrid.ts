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
  kind: 'wildfire' | 'quench_chain' | 'bellows_spread';
}

export interface PointTarget {
  x: number;
  z: number;
  radius?: number;
}

export interface ApplyElementResult {
  events: ReactionEvent[];
  affectedCells: SurfaceCell[];
  electrifiedCells: SurfaceCell[];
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

  /**
   * Deep chasm water blocks passage unless bridged by Water+Wood (overgrown_wood) or kiln_stone!
   */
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

  /**
   * Checks whether a solid pillar/stake sits near a position (used for Wind wall-slam damage!).
   */
  public hasHardObstacleNear(wx: number, wz: number, radius = 1.2): boolean {
    const center = this.worldToGrid(wx, wz);
    const r = Math.ceil(radius);
    for (let dz = -r; dz <= r; dz++) {
      for (let dx = -r; dx <= r; dx++) {
        const c = this.getCell(center.gx + dx, center.gz + dz);
        if (!c) continue;
        if (
          c.isBlocked ||
          c.surface === 'earth_pillar' ||
          c.surface === 'metal_stake' ||
          c.surface === 'red_hot_metal' ||
          c.surface === 'kiln_stone'
        ) {
          return true;
        }
      }
    }
    return false;
  }

  public applyElement(
    wx: number,
    wz: number,
    radius: number,
    element: ElementType
  ): ApplyElementResult {
    const center = this.worldToGrid(wx, wz);
    const rCells = Math.ceil(radius / this.cellSize);

    const affectedCells: SurfaceCell[] = [];
    const electrifiedCells: SurfaceCell[] = [];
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

        cell.surface = outcome.newSurface;
        cell.surfaceTimer = outcome.surfaceDuration;
        cell.cloud = outcome.newCloud;
        cell.cloudTimer = outcome.cloudDuration;
        affectedCells.push(cell);

        if (
          outcome.newSurface === 'electrified_water' ||
          outcome.newCloud === 'electrified_steam' ||
          (element === 'lightning' &&
            (outcome.newSurface === 'metal_stake' || outcome.newSurface === 'red_hot_metal'))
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

    // 1. Instant 3D Conductive Lightning Network (Water + Metal Stakes + Red-Hot Metal + Steam; Earth insulates!)
    if (lightningSeeds.length > 0) {
      const conducted = this.propagateLightning(lightningSeeds, 240);
      for (const c of conducted) {
        electrifiedCells.push(c);
        affectedCells.push(c);
      }
      if (conducted.length > 0) {
        reactionCounts.set(
          'electro_conduction',
          (reactionCounts.get('electro_conduction') ?? 0) + conducted.length
        );
        bestBonusDamage = Math.max(bestBonusDamage, 36);
      }
    }

    // 2. Water -> Wood Overgrowth bridge spread (grows lush walkable vine bridge across water!)
    if (overgrowthSeeds.length > 0) {
      const grown = this.propagateOvergrowth(overgrowthSeeds, 26);
      for (const c of grown) {
        woodGrownCells.push(c);
        affectedCells.push(c);
      }
      if (grown.length > 0) {
        reactionCounts.set(
          'overgrowth',
          (reactionCounts.get('overgrowth') ?? 0) + grown.length
        );
      }
    }

    // 3. Staggered Wildfire cascade through connected vines / overgrown wood
    if (wildfireSeeds.length > 0) {
      const queued = this.scheduleWildfireWave(wildfireSeeds, 180);
      if (queued > 0) {
        reactionCounts.set('wildfire', (reactionCounts.get('wildfire') ?? 0) + queued);
      }
    }

    // 4. Staggered Quench Explosion cascade through adjacent red-hot metal / lava
    if (quenchSeeds.length > 0) {
      const queued = this.scheduleQuenchWave(quenchSeeds, 90);
      if (queued > 0) {
        reactionCounts.set(
          'quench_explosion',
          (reactionCounts.get('quench_explosion') ?? 0) + queued
        );
      }
    }

    // 5. Wind Bellows Flare: expands fire/lava ring outward!
    if (bellowsSeeds.length > 0) {
      const expanded = this.expandBellowsFire(bellowsSeeds, 40);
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
        type,
        gx: center.gx,
        gz: center.gz,
        worldX: wx,
        worldZ: wz,
        damage: bestBonusDamage,
        radius: Math.min(8.0, radius + Math.sqrt(count) * 0.5),
        chainCount: count,
        labelZh: meta.labelZh,
        color: meta.color,
      });
    }

    this.dirty = true;
    return {
      events,
      affectedCells,
      electrifiedCells,
      quenchCells,
      kilnCells,
      woodGrownCells,
    };
  }

  private isConductor(cell: SurfaceCell): boolean {
    if (cell.isBlocked) return false;
    if (cell.surface === 'earth_pillar' || cell.surface === 'kiln_stone') return false;
    return (
      cell.surface === 'water' ||
      cell.surface === 'electrified_water' ||
      cell.surface === 'metal_stake' ||
      cell.surface === 'red_hot_metal' ||
      cell.cloud === 'steam' ||
      cell.cloud === 'electrified_steam'
    );
  }

  private propagateLightning(seeds: SurfaceCell[], maxCells: number): SurfaceCell[] {
    const visited = new Set<number>();
    const queue: SurfaceCell[] = [];
    const newlyElectrified: SurfaceCell[] = [];

    for (const s of seeds) {
      visited.add(s.gz * this.width + s.gx);
      queue.push(s);
    }

    let head = 0;
    while (head < queue.length && newlyElectrified.length < maxCells) {
      const curr = queue[head++];
      // Metal stakes can arc slightly wider (radius 2) so metal pylons act as real lightning relays!
      const isMetal = curr.surface === 'metal_stake' || curr.surface === 'red_hot_metal';
      const reach = isMetal ? 2 : 1;

      for (let dz = -reach; dz <= reach; dz++) {
        for (let dx = -reach; dx <= reach; dx++) {
          if (dx === 0 && dz === 0) continue;
          const nx = curr.gx + dx;
          const nz = curr.gz + dz;
          if (!this.inBounds(nx, nz)) continue;
          const nIdx = nz * this.width + nx;
          if (visited.has(nIdx)) continue;
          const next = this.cells[nIdx];
          if (!this.isConductor(next)) continue;

          visited.add(nIdx);
          if (next.surface === 'water' || next.surface === 'electrified_water') {
            next.surface = 'electrified_water';
            next.surfaceTimer = 7.5;
          }
          if (next.cloud === 'steam' || next.cloud === 'electrified_steam') {
            next.cloud = 'electrified_steam';
            next.cloudTimer = 8.5;
          }
          newlyElectrified.push(next);
          queue.push(next);
        }
      }
    }

    return newlyElectrified;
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
        next.surfaceTimer = next.isDeepChasm ? 40 : 28;
        grown.push(next);
        queue.push({ cell: next, depth: depth + 1 });
      }
    }
    return grown;
  }

  private scheduleWildfireWave(seeds: SurfaceCell[], maxCells: number): number {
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
          delay: (dist + 1) * 0.04,
          kind: 'wildfire',
        });
        queue.push({ cell: next, dist: dist + 1 });
        count++;
      }
    }
    return count;
  }

  private scheduleQuenchWave(seeds: SurfaceCell[], maxCells: number): number {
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
        if (next.surface !== 'red_hot_metal' && next.surface !== 'molten_lava') continue;

        visited.add(nIdx);
        this.pendingWaves.push({
          gx: nx,
          gz: nz,
          delay: (dist + 1) * 0.03,
          kind: 'quench_chain',
        });
        queue.push({ cell: next, dist: dist + 1 });
        count++;
      }
    }
    return count;
  }

  private expandBellowsFire(seeds: SurfaceCell[], maxCells: number): SurfaceCell[] {
    const added: SurfaceCell[] = [];
    for (const s of seeds) {
      for (const [dx, dz] of NEIGHBORS_8) {
        if (added.length >= maxCells) return added;
        const next = this.getCell(s.gx + dx, s.gz + dz);
        if (!next || next.isBlocked || next.isDeepChasm) continue;
        if (next.surface === 'none' || next.surface === 'vines' || next.surface === 'overgrown_wood') {
          next.surface = 'fire';
          next.surfaceTimer = 9.5;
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

      for (const w of this.pendingWaves) {
        w.delay -= dt;
        if (w.delay <= 0) {
          const cell = this.getCell(w.gx, w.gz);
          if (!cell || cell.isBlocked) continue;
          if (w.kind === 'wildfire' && (cell.surface === 'vines' || cell.surface === 'overgrown_wood')) {
            cell.surface = cell.isDeepChasm ? 'water' : 'fire';
            cell.surfaceTimer = cell.isDeepChasm ? 0 : 10.0;
            triggeredCells.push(cell);
            sampleCell = cell;
            wildfireCount++;
            this.dirty = true;
          } else if (
            w.kind === 'quench_chain' &&
            (cell.surface === 'red_hot_metal' || cell.surface === 'molten_lava')
          ) {
            cell.surface = cell.surface === 'red_hot_metal' ? 'metal_stake' : 'kiln_stone';
            cell.surfaceTimer = 18;
            cell.cloud = 'steam';
            cell.cloudTimer = 10;
            triggeredCells.push(cell);
            sampleCell = cell;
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
          type,
          gx: sampleCell.gx,
          gz: sampleCell.gz,
          worldX: pos.x,
          worldZ: pos.z,
          damage: type === 'quench_explosion' ? 48 : 30,
          radius: type === 'quench_explosion' ? 3.5 : 2.5,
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
          } else if (c.surface === 'red_hot_metal') {
            c.surface = 'metal_stake';
            c.surfaceTimer = 14;
          } else if (c.surface === 'molten_lava') {
            c.surface = 'kiln_stone';
            c.surfaceTimer = 12;
          } else if (c.surface === 'electrified_water') {
            c.surface = 'water';
            c.surfaceTimer = 12;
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

  /**
   * Read-only simulation for Tactical Bullet-Time chain preview.
   */
  public previewElement(
    wx: number,
    wz: number,
    radius: number,
    element: ElementType,
    targets: ReadonlyArray<PointTarget> = [],
    conduits: ReadonlyArray<PointTarget> = []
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
    const quenchQueue: SurfaceCell[] = [];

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
        else if (outcome.chainPropagate === 'quench_chain') quenchQueue.push(cell);
      }
    }

    // Simulate wildfire spread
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

    // Simulate lightning conduction across Water + Metal Stakes + Steam
    const visBolt = new Set<number>(lightningQueue.map((c) => c.gz * this.width + c.gx));
    head = 0;
    while (head < lightningQueue.length && visBolt.size < 220) {
      const curr = lightningQueue[head++];
      const reach = curr.surface === 'metal_stake' || curr.surface === 'red_hot_metal' ? 2 : 1;
      for (let dz = -reach; dz <= reach; dz++) {
        for (let dx = -reach; dx <= reach; dx++) {
          if (dx === 0 && dz === 0) continue;
          const nx = curr.gx + dx;
          const nz = curr.gz + dz;
          if (!this.inBounds(nx, nz)) continue;
          const nIdx = nz * this.width + nx;
          if (visBolt.has(nIdx)) continue;
          const next = this.cells[nIdx];
          if (!this.isConductor(next)) continue;
          visBolt.add(nIdx);
          previewMap.set(nIdx, { gx: nx, gz: nz, kind: 'conduct' });
          reactionsSet.add('electro_conduction');
          lightningQueue.push(next);
        }
      }
    }

    // Simulate quench chain
    const visQuench = new Set<number>(quenchQueue.map((c) => c.gz * this.width + c.gx));
    head = 0;
    while (head < quenchQueue.length && visQuench.size < 80) {
      const curr = quenchQueue[head++];
      for (const [dx, dz] of NEIGHBORS_8) {
        const nx = curr.gx + dx;
        const nz = curr.gz + dz;
        if (!this.inBounds(nx, nz)) continue;
        const nIdx = nz * this.width + nx;
        if (visQuench.has(nIdx)) continue;
        const next = this.cells[nIdx];
        if (next.isBlocked) continue;
        if (next.surface === 'red_hot_metal' || next.surface === 'molten_lava') {
          visQuench.add(nIdx);
          previewMap.set(nIdx, { gx: nx, gz: nz, kind: 'quench' });
          reactionsSet.add('quench_explosion');
          quenchQueue.push(next);
        }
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

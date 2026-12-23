import { describe, expect, it } from 'vitest';
import { SurfaceGrid } from '../src/engine/SurfaceGrid';

describe('SurfaceGrid Wu Xing + Wind/Lightning spatial mechanics', () => {
  it('bridges a deep chasm with Wood + Water overgrown_wood instead of ice', () => {
    const grid = new SurfaceGrid(40, 40, 1.0);
    grid.setDeepChasmRect(-4, 4, -2, 2);

    expect(grid.isWalkable(0, 0)).toBe(false);

    // Casting Wood onto deep chasm water triggers Water+Wood Overgrowth bridge!
    const res = grid.applyElement(0, 0, 2.2, 'wood');
    expect(res.events.some((e) => e.type === 'overgrowth')).toBe(true);
    expect(grid.isWalkable(0, 0)).toBe(true);
  });

  it('conducts lightning across Water + Metal Stake relay network while Earth insulates', () => {
    const grid = new SurfaceGrid(40, 40, 1.0);
    grid.paintSurfaceRect(-5, -2, -1, 1, 'water', 25);
    // Metal stake bridges a 2m gap between water puddles!
    grid.paintSurfaceCircle(0, 0, 0.8, 'metal_stake', 25);
    grid.paintSurfaceRect(2, 5, -1, 1, 'water', 25);

    const res = grid.applyElement(-4.5, 0, 1.2, 'lightning');
    expect(res.events.some((e) => e.type === 'electro_conduction')).toBe(true);
    expect(grid.getCellAtWorld(4.5, 0)?.surface).toBe('electrified_water');
  });

  it('cascades Wildfire across connected vines and Quench Explosion across red-hot metal', () => {
    const grid = new SurfaceGrid(40, 40, 1.0);
    grid.paintSurfaceRect(-5, 5, 0, 1, 'vines', 25);
    grid.applyElement(-4.5, 0.5, 1.2, 'fire');
    const wave = grid.flushPendingWaves();
    expect(wave.triggeredCells.length).toBeGreaterThan(6);
    expect(grid.getCellAtWorld(4.5, 0.5)?.surface).toBe('fire');

    // Quench chain on red_hot_metal
    grid.paintSurfaceRect(-3, 3, -5, -4, 'red_hot_metal', 20);
    const q = grid.applyElement(-2.5, -4.5, 1.2, 'water');
    expect(q.events.some((e) => e.type === 'quench_explosion')).toBe(true);
    grid.flushPendingWaves();
    expect(grid.getCellAtWorld(2.5, -4.5)?.cloud).toBe('steam');
  });

  it('previews Quench Explosion & Lightning Conduit chains without mutating grid state', () => {
    const grid = new SurfaceGrid(40, 40, 1.0);
    grid.paintSurfaceRect(-3, 3, -1, 1, 'red_hot_metal', 20);

    const preview = grid.previewElement(-2.5, 0, 1.4, 'water', [{ x: 2.5, z: 0 }]);
    expect(preview.reactions).toContain('quench_explosion');
    expect(preview.estimatedTargets).toBe(1);
    expect(grid.getCellAtWorld(2.5, 0)?.surface).toBe('red_hot_metal');
  });
});

import { describe, expect, it } from 'vitest';
import { ConstructSnapshot, SurfaceGrid } from '../src/engine/SurfaceGrid';

describe('SurfaceGrid v0.2 3-layer spatial mechanics', () => {
  it('bridges a deep chasm with Wood + Water overgrown_wood', () => {
    const grid = new SurfaceGrid(40, 40, 1.0);
    grid.setDeepChasmRect(-4, 4, -2, 2);

    expect(grid.isWalkable(0, 0)).toBe(false);
    const res = grid.applyElement(0, 0, 2.2, 'wood');
    expect(res.events.some((e) => e.type === 'overgrowth')).toBe(true);
    expect(grid.isWalkable(0, 0)).toBe(true);
  });

  it('conducts lightning across dry land via 3D Bronze Metal Stake construct while Earth Pillar insulates', () => {
    const grid = new SurfaceGrid(40, 40, 1.0);
    grid.paintSurfaceRect(-6, -3, -1, 1, 'water', 14);
    grid.paintSurfaceRect(3, 6, -1, 1, 'water', 14);

    // Bridge dry gap (-2..2) using a 3D Metal Stake Construct at x=0, z=0
    const stakes: ConstructSnapshot[] = [
      { id: 1, type: 'metal_stake', x: 0, z: 0, redHot: false, effectRadius: 3.8 },
    ];

    const res = grid.applyElement(-4.5, 0, 1.2, 'lightning', stakes);
    expect(res.events.some((e) => e.type === 'electro_conduction')).toBe(true);
    expect(res.electrifiedConstructIds).toContain(1);
    expect(grid.getCellAtWorld(4.5, 0)?.surface).toBe('electrified_water');

    // Now place an Earth Pillar insulating x=0, z=-5 water strip
    grid.paintSurfaceRect(-4, 4, -6, -4, 'water', 14);
    const pillars: ConstructSnapshot[] = [
      { id: 2, type: 'earth_pillar', x: 0, z: -5, redHot: false, effectRadius: 2.8 },
    ];
    grid.applyElement(-3.5, -5, 1.2, 'lightning', pillars);
    expect(grid.getCellAtWorld(0, -5)?.surface).toBe('water'); // Insulated by Earth Pillar!
  });

  it('pushes steam clouds downwind along wind vector and cascades wildfire with shared explosionId', () => {
    const grid = new SurfaceGrid(40, 40, 1.0);
    grid.paintSurfaceCircle(0, 0, 1.5, 'none', 0, 'steam', 8);

    const moved = grid.pushCloudsAlongVector(0, 0, 2.0, 1, 0, 3);
    expect(moved).toBeGreaterThan(0);
    expect(grid.getCellAtWorld(3, 0)?.cloud).toBe('steam');

    grid.paintSurfaceRect(-5, 5, 4, 5, 'vines', 14);
    const initial = grid.applyElement(-4.5, 4.5, 1.2, 'fire');
    const wave = grid.flushPendingWaves();
    expect(wave.triggeredCells.length).toBeGreaterThan(5);
    expect(wave.waveEvents[0].explosionId).toBe(initial.explosionId);
  });

  it('previews Red-Hot Metal Stake Quench Explosion in bullet-time without mutating state', () => {
    const grid = new SurfaceGrid(40, 40, 1.0);
    const hotStake: ConstructSnapshot[] = [
      { id: 9, type: 'metal_stake', x: 0, z: 0, redHot: true, effectRadius: 3.8 },
    ];

    const preview = grid.previewElement(0, 0, 2.0, 'water', [{ x: 0.5, z: 0 }], [], hotStake);
    expect(preview.reactions).toContain('quench_explosion');
    expect(preview.estimatedTargets).toBe(1);
  });
});

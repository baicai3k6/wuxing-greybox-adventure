import { describe, expect, it } from 'vitest';
import {
  resolveEntityElementalHit,
  resolveSurfaceInteraction,
} from '../src/engine/ElementalRules';
import { StatusType } from '../src/types/game';

describe('Wu Xing + Wind/Lightning surface chemistry', () => {
  it('heats metal into red_hot_metal and triggers signature Quench Explosion on water', () => {
    const heated = resolveSurfaceInteraction('metal_stake', 'none', 'fire', false);
    expect(heated.newSurface).toBe('red_hot_metal');
    expect(heated.reaction).toBe('superheat_metal');

    const quenched = resolveSurfaceInteraction('red_hot_metal', 'none', 'water', false);
    expect(quenched.reaction).toBe('quench_explosion');
    expect(quenched.newCloud).toBe('steam');
    expect(quenched.bonusDamage).toBeGreaterThanOrEqual(50);
  });

  it('grows walkable overgrown_wood when wood meets water and ignites wildfire on fire', () => {
    const overgrown = resolveSurfaceInteraction('vines', 'none', 'water', true);
    expect(overgrown.newSurface).toBe('overgrown_wood');
    expect(overgrown.reaction).toBe('overgrowth');

    const wildfire = resolveSurfaceInteraction('overgrown_wood', 'none', 'fire', false);
    expect(wildfire.reaction).toBe('wildfire');
    expect(wildfire.chainPropagate).toBe('wildfire');
  });

  it('turns earth + water into mud and bakes mud + fire into kiln_stone petrification', () => {
    const mud = resolveSurfaceInteraction('earth_pillar', 'none', 'water', false);
    expect(mud.newSurface).toBe('mud');
    expect(mud.reaction).toBe('quagmire');

    const kiln = resolveSurfaceInteraction('mud', 'none', 'fire', false);
    expect(kiln.newSurface).toBe('kiln_stone');
    expect(kiln.reaction).toBe('kiln_petrify');
  });

  it('cleaves vines with metal (timber_shatter) and fans flames with wind (bellows_flare)', () => {
    const cleave = resolveSurfaceInteraction('vines', 'none', 'metal', false);
    expect(cleave.reaction).toBe('timber_shatter');
    expect(cleave.bonusDamage).toBeGreaterThan(35);

    const flare = resolveSurfaceInteraction('red_hot_metal', 'none', 'wind', false);
    expect(flare.reaction).toBe('bellows_flare');
    expect(flare.chainPropagate).toBe('bellows_spread');
  });

  it('clears miasma with wind and insulates lightning with earth', () => {
    const cleared = resolveSurfaceInteraction('none', 'miasma', 'wind', false);
    expect(cleared.newCloud).toBe('none');
    expect(cleared.reaction).toBe('miasma_clear');

    const insulated = resolveSurfaceInteraction('earth_pillar', 'none', 'lightning', false);
    expect(insulated.reaction).toBeUndefined();
    expect(insulated.chainPropagate).toBeUndefined();
  });
});

describe('Wu Xing actor status synergies', () => {
  it('petrifies mudded targets hit by fire and cleaves entangled targets hit by metal', () => {
    const kilnHit = resolveEntityElementalHit(new Set<StatusType>(['mudded']), 'fire');
    expect(kilnHit.triggeredReaction).toBe('kiln_petrify');
    expect(kilnHit.appliedStatuses.some((s) => s.type === 'petrified')).toBe(true);

    const metalHit = resolveEntityElementalHit(new Set<StatusType>(['entangled']), 'metal');
    expect(metalHit.triggeredReaction).toBe('timber_shatter');
    expect(metalHit.damageMultiplier).toBeGreaterThanOrEqual(2.0);
  });

  it('triggers quench explosion damage when water hits scorched target', () => {
    const quench = resolveEntityElementalHit(new Set<StatusType>(['scorched']), 'water');
    expect(quench.triggeredReaction).toBe('quench_explosion');
    expect(quench.damageMultiplier).toBeGreaterThanOrEqual(1.8);
  });
});

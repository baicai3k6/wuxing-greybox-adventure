import { describe, expect, it } from 'vitest';
import {
  BAZI_TIERS,
  ELEMENT_SKILLS,
  resolveEntityElementalHit,
  resolveSurfaceInteraction,
} from '../src/engine/ElementalRules';
import { StatusType } from '../src/types/game';

describe('Wu Xing + Wind/Lightning v0.2 surface & status chemistry', () => {
  it('quenches molten_lava with water into Quench Explosion + steam cloud + high toughness damage', () => {
    const quenched = resolveSurfaceInteraction('molten_lava', 'none', 'water', false);
    expect(quenched.reaction).toBe('quench_explosion');
    expect(quenched.newCloud).toBe('steam');
    expect(quenched.toughnessDamage).toBeGreaterThanOrEqual(40);
  });

  it('grows walkable overgrown_wood when wood meets water and ignites wildfire on fire', () => {
    const overgrown = resolveSurfaceInteraction('vines', 'none', 'water', true);
    expect(overgrown.newSurface).toBe('overgrown_wood');
    expect(overgrown.reaction).toBe('overgrowth');

    const wildfire = resolveSurfaceInteraction('overgrown_wood', 'none', 'fire', false);
    expect(wildfire.reaction).toBe('wildfire');
    expect(wildfire.chainPropagate).toBe('wildfire');
  });

  it('turns water + earth into mud and bakes mud + fire into kiln_stone petrification', () => {
    const mud = resolveSurfaceInteraction('water', 'none', 'earth', false);
    expect(mud.newSurface).toBe('mud');
    expect(mud.reaction).toBe('quagmire');

    const kiln = resolveSurfaceInteraction('mud', 'none', 'fire', false);
    expect(kiln.newSurface).toBe('kiln_stone');
    expect(kiln.reaction).toBe('kiln_petrify');
  });

  it('cleaves vines with metal and fans fire into Flame Heatwave cloud with wind', () => {
    const cleave = resolveSurfaceInteraction('vines', 'none', 'metal', false);
    expect(cleave.reaction).toBe('timber_shatter');
    expect(cleave.toughnessDamage).toBeGreaterThan(30);

    const flare = resolveSurfaceInteraction('fire', 'none', 'wind', false);
    expect(flare.reaction).toBe('bellows_flare');
    expect(flare.newCloud).toBe('heatwave');
    expect(flare.chainPropagate).toBe('bellows_spread');
  });

  it('clears miasma with wind and insulates lightning with kiln_stone', () => {
    const cleared = resolveSurfaceInteraction('none', 'miasma', 'wind', false);
    expect(cleared.newCloud).toBe('none');
    expect(cleared.reaction).toBe('miasma_clear');

    const insulated = resolveSurfaceInteraction('kiln_stone', 'none', 'lightning', false);
    expect(insulated.reaction).toBeUndefined();
  });

  it('defines 2-char starter skills and 5-tier BaZi epiphany weights favoring Strong->Damage and Weak->Buff/Debuff', () => {
    expect(ELEMENT_SKILLS.fire[0].baseNameZh).toBe('火弹');
    expect(ELEMENT_SKILLS.fire[1].baseNameZh).toBe('生火');
    expect(ELEMENT_SKILLS.fire[2].baseNameZh).toBe('暖火');
    expect(ELEMENT_SKILLS.fire[3].baseNameZh).toBe('火印');

    expect(BAZI_TIERS.extreme_strong.epiphanyWeights.damage).toBeGreaterThan(
      BAZI_TIERS.weak.epiphanyWeights.damage
    );
    expect(BAZI_TIERS.extreme_weak.epiphanyWeights.debuff).toBeGreaterThan(
      BAZI_TIERS.strong.epiphanyWeights.debuff
    );
  });

  it('triggers Quench Explosion and Conductive stun synergies directly on actors', () => {
    const quench = resolveEntityElementalHit(new Set<StatusType>(['scorched']), 'water');
    expect(quench.triggeredReaction).toBe('quench_explosion');
    expect(quench.bonusToughnessDamage).toBeGreaterThan(35);

    const conductiveShock = resolveEntityElementalHit(new Set<StatusType>(['conductive']), 'lightning');
    expect(conductiveShock.triggeredReaction).toBe('electro_conduction');
    expect(conductiveShock.appliedStatuses.some((s) => s.type === 'stunned')).toBe(true);
  });
});

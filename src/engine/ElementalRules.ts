import {
  AbilityDefinition,
  CloudType,
  ElementType,
  ReactionType,
  StatusType,
  SurfaceType,
} from '../types/game';

export const ABILITIES: Record<ElementType, AbilityDefinition> = {
  wood: {
    id: 'wood',
    category: 'material',
    keyLabel: '1',
    nameZh: '木 · 灵藤',
    nameEn: 'Wood',
    cooldown: 0.9,
    radius: 2.4,
    range: 16,
    projectileSpeed: 20,
    baseDamage: 12,
    color: 0x3f9c4e,
    cssColor: '#4ade80',
    shortTag: '缠绕 · 水生木搭桥 · 燃料',
    description: '生出3D灵藤缠绕敌人；浇水疯长成可通行的生机藤桥并回血，遇火野火燎原，遇金断木飞刺。',
  },
  fire: {
    id: 'fire',
    category: 'material',
    keyLabel: '2',
    nameZh: '火 · 熔焰',
    nameEn: 'Fire',
    cooldown: 0.75,
    radius: 2.2,
    range: 16,
    projectileSpeed: 22,
    baseDamage: 22,
    color: 0xff6b2b,
    cssColor: '#fb923c',
    shortTag: '燎原 · 烤红金土 · 窑烧石化',
    description: '点燃木藤与营火烤果；将金桩/土石烤至赤热态（配水淬爆！）；将泥沼烧结成坚硬陶石封禁敌人。',
  },
  water: {
    id: 'water',
    category: 'material',
    keyLabel: '3',
    nameZh: '水 · 甘霖',
    nameEn: 'Water',
    cooldown: 0.95,
    radius: 3.0,
    range: 17,
    projectileSpeed: 0,
    baseDamage: 8,
    color: 0x38bdf8,
    cssColor: '#38bdf8',
    shortTag: '骤冷淬爆 · 催熟灵果 · 导电',
    description: '浇灌灵木成桥与催熟野果；浇向赤热金/熔岩引发「骤冷淬火爆破」；混土成泥沼；为雷电铺路。',
  },
  earth: {
    id: 'earth',
    category: 'material',
    keyLabel: '4',
    nameZh: '土 · 岩脉',
    nameEn: 'Earth',
    cooldown: 1.15,
    radius: 2.0,
    range: 15,
    projectileSpeed: 0,
    baseDamage: 18,
    color: 0xb08968,
    cssColor: '#d4a373',
    shortTag: '立柱掩体 · 封毒瘴 · 混水泥沼',
    description: '隆起3D岩柱阻挡弹道与绝缘防雷，可永久封堵毒瘴泉眼；遇水化泥沼，遇火成熔岩。',
  },
  metal: {
    id: 'metal',
    category: 'material',
    keyLabel: '5',
    nameZh: '金 · 青铜桩',
    nameEn: 'Metal',
    cooldown: 0.95,
    radius: 1.9,
    range: 16,
    projectileSpeed: 26,
    baseDamage: 24,
    color: 0xd4af37,
    cssColor: '#eab308',
    shortTag: '立桩导电 · 金克木斩 · 烤红淬爆',
    description: '打入3D青铜金桩，充当导体中继点；斩碎木藤触发飞刺暴击；被火烤红后再泼水触发骤冷淬爆！',
  },
  wind: {
    id: 'wind',
    category: 'force',
    keyLabel: 'Q',
    nameZh: '风 · 御风势',
    nameEn: 'Wind',
    cooldown: 1.0,
    radius: 3.4,
    range: 16,
    projectileSpeed: 0,
    baseDamage: 10,
    color: 0x5eead4,
    cssColor: '#5eead4',
    shortTag: '吹飞撞柱 · 鼓风炉爆 · 散毒瘴',
    description: '空间之势：吹飞敌人撞击土柱/金桩造成重创，吹散毒瘴，对火焰/赤金/熔岩触发「鼓风炉爆」蔓延！',
  },
  lightning: {
    id: 'lightning',
    category: 'force',
    keyLabel: 'E',
    nameZh: '雷 · 引雷势',
    nameEn: 'Lightning',
    cooldown: 1.1,
    radius: 2.1,
    range: 18,
    projectileSpeed: 0,
    baseDamage: 26,
    color: 0xfef08a,
    cssColor: '#fde047',
    shortTag: '全网导电 · 天雷引火 · 启机关',
    description: '传导之势：沿相连的水洼、金桩与蒸汽云瞬间全网暴走感电并激活古机关；劈木起火，遇土绝缘。',
  },
};

export const ABILITY_ORDER: ElementType[] = [
  'wood',
  'fire',
  'water',
  'earth',
  'metal',
  'wind',
  'lightning',
];

export interface SurfaceReactionOutcome {
  newSurface: SurfaceType;
  surfaceDuration: number;
  newCloud: CloudType;
  cloudDuration: number;
  reaction?: ReactionType;
  bonusDamage: number;
  chainPropagate?:
    | 'wildfire'
    | 'overgrowth'
    | 'conduct_lightning'
    | 'quench_chain'
    | 'bellows_spread';
}

export const REACTION_META: Record<
  ReactionType,
  { labelZh: string; color: number; cssColor: string; focusRestore: number }
> = {
  quench_explosion: {
    labelZh: '💥 骤冷淬火爆破!',
    color: 0xf97316,
    cssColor: '#fb923c',
    focusRestore: 18,
  },
  wildfire: {
    labelZh: '🔥 木生火 · 野火燎原!',
    color: 0xff5a1f,
    cssColor: '#ff7849',
    focusRestore: 14,
  },
  overgrowth: {
    labelZh: '🌿 水生木 · 灵藤繁茂!',
    color: 0x22c55e,
    cssColor: '#4ade80',
    focusRestore: 10,
  },
  timber_shatter: {
    labelZh: '⚔️ 金克木 · 断木飞刺!',
    color: 0xeab308,
    cssColor: '#facc15',
    focusRestore: 14,
  },
  superheat_metal: {
    labelZh: '♨️ 火克金 · 赤热灼金!',
    color: 0xef4444,
    cssColor: '#f87171',
    focusRestore: 8,
  },
  molten_smelt: {
    labelZh: '🌋 火生土 · 熔岩地裂!',
    color: 0xea580c,
    cssColor: '#fb923c',
    focusRestore: 10,
  },
  quagmire: {
    labelZh: '🟤 土克水 · 沉重泥沼!',
    color: 0x92400e,
    cssColor: '#d97706',
    focusRestore: 8,
  },
  kiln_petrify: {
    labelZh: '🧱 窑火烧结 · 陶化石封!',
    color: 0xd97706,
    cssColor: '#fbbf24',
    focusRestore: 16,
  },
  bellows_flare: {
    labelZh: '🌪️ 鼓风助燃 · 炉火狂飙!',
    color: 0xf59e0b,
    cssColor: '#fbbf24',
    focusRestore: 14,
  },
  electro_conduction: {
    labelZh: '⚡ 金水雷网 · 全网感电!',
    color: 0xfde047,
    cssColor: '#fef08a',
    focusRestore: 14,
  },
  sky_ignition: {
    labelZh: '🌩️ 天雷引火!',
    color: 0xf97316,
    cssColor: '#fdba74',
    focusRestore: 10,
  },
  steam_veil: {
    labelZh: '💨 水火相激 · 蒸汽云雾!',
    color: 0xe2e8f0,
    cssColor: '#e2e8f0',
    focusRestore: 8,
  },
  miasma_clear: {
    labelZh: '🍃 清风散瘴!',
    color: 0x5eead4,
    cssColor: '#5eead4',
    focusRestore: 8,
  },
  earth_plug: {
    labelZh: '🪨 筑土封瘴!',
    color: 0xd4a373,
    cssColor: '#d4a373',
    focusRestore: 12,
  },
};

/**
 * Pure deterministic 3-layer Wu Xing (Materials) x Wind/Lightning (Forces) x Intermediate States resolver.
 */
export function resolveSurfaceInteraction(
  currentSurface: SurfaceType,
  currentCloud: CloudType,
  incoming: ElementType,
  isDeepChasm: boolean
): SurfaceReactionOutcome {
  // === FORCE 1: WIND (Spatial Motion, Clearing Miasma, Bellows Flare) ===
  if (incoming === 'wind') {
    if (currentCloud === 'miasma') {
      return {
        newSurface: currentSurface,
        surfaceDuration: currentSurface === 'none' ? 0 : 12,
        newCloud: 'none',
        cloudDuration: 0,
        reaction: 'miasma_clear',
        bonusDamage: 6,
      };
    }
    if (
      currentSurface === 'fire' ||
      currentSurface === 'red_hot_metal' ||
      currentSurface === 'molten_lava'
    ) {
      return {
        newSurface: currentSurface,
        surfaceDuration: 12,
        newCloud: currentCloud,
        cloudDuration: currentCloud === 'none' ? 0 : 6,
        reaction: 'bellows_flare',
        bonusDamage: 34,
        chainPropagate: 'bellows_spread',
      };
    }
    return {
      newSurface: currentSurface,
      surfaceDuration: currentSurface === 'none' ? 0 : 10,
      newCloud: currentCloud === 'steam' ? 'none' : currentCloud,
      cloudDuration: 0,
      bonusDamage: 0,
    };
  }

  // === FORCE 2: LIGHTNING (Conductive Network: Metal + Water + Steam; Wood ignites; Earth insulates) ===
  if (incoming === 'lightning') {
    if (currentSurface === 'earth_pillar' || currentSurface === 'kiln_stone') {
      // Earth insulates lightning!
      return {
        newSurface: currentSurface,
        surfaceDuration: 18,
        newCloud: currentCloud,
        cloudDuration: currentCloud === 'none' ? 0 : 6,
        bonusDamage: 0,
      };
    }
    if (
      currentSurface === 'water' ||
      currentSurface === 'electrified_water' ||
      currentSurface === 'metal_stake' ||
      currentSurface === 'red_hot_metal' ||
      currentCloud === 'steam' ||
      currentCloud === 'electrified_steam'
    ) {
      const nextSurf: SurfaceType =
        currentSurface === 'water' || currentSurface === 'electrified_water'
          ? 'electrified_water'
          : currentSurface;
      const nextCloud: CloudType =
        currentCloud === 'steam' || currentCloud === 'electrified_steam'
          ? 'electrified_steam'
          : currentCloud;
      const bonus = currentSurface === 'red_hot_metal' ? 46 : 34;
      return {
        newSurface: nextSurf,
        surfaceDuration: nextSurf === 'electrified_water' ? 7.5 : 22,
        newCloud: nextCloud,
        cloudDuration: nextCloud === 'electrified_steam' ? 8.5 : 0,
        reaction: 'electro_conduction',
        bonusDamage: bonus,
        chainPropagate: 'conduct_lightning',
      };
    }
    if (currentSurface === 'vines' || currentSurface === 'overgrown_wood') {
      return {
        newSurface: 'fire',
        surfaceDuration: 9.5,
        newCloud: currentCloud,
        cloudDuration: currentCloud === 'none' ? 0 : 5,
        reaction: 'sky_ignition',
        bonusDamage: 30,
        chainPropagate: 'wildfire',
      };
    }
    return {
      newSurface: currentSurface,
      surfaceDuration: currentSurface === 'none' ? 0 : 10,
      newCloud: currentCloud,
      cloudDuration: currentCloud === 'none' ? 0 : 5,
      bonusDamage: 0,
    };
  }

  // === MATERIAL 1: WOOD ===
  if (incoming === 'wood') {
    if (currentSurface === 'water' || currentSurface === 'electrified_water') {
      // Water feeds Wood -> Overgrown walkable vine bridge!
      return {
        newSurface: 'overgrown_wood',
        surfaceDuration: isDeepChasm ? 40 : 28,
        newCloud: currentCloud,
        cloudDuration: currentCloud === 'none' ? 0 : 5,
        reaction: 'overgrowth',
        bonusDamage: 0,
        chainPropagate: 'overgrowth',
      };
    }
    if (currentSurface === 'fire' || currentSurface === 'molten_lava') {
      return {
        newSurface: 'fire',
        surfaceDuration: 11,
        newCloud: currentCloud,
        cloudDuration: currentCloud === 'none' ? 0 : 5,
        reaction: 'wildfire',
        bonusDamage: 32,
        chainPropagate: 'wildfire',
      };
    }
    return {
      newSurface: 'vines',
      surfaceDuration: isDeepChasm ? 28 : 26,
      newCloud: currentCloud,
      cloudDuration: currentCloud === 'none' ? 0 : 5,
      bonusDamage: 0,
    };
  }

  // === MATERIAL 2: FIRE ===
  if (incoming === 'fire') {
    if (currentSurface === 'vines' || currentSurface === 'overgrown_wood') {
      const extra = currentSurface === 'overgrown_wood' ? 46 : 36;
      return {
        newSurface: isDeepChasm ? 'water' : 'fire',
        surfaceDuration: isDeepChasm ? 0 : 10.5,
        newCloud: 'none',
        cloudDuration: 0,
        reaction: 'wildfire',
        bonusDamage: extra,
        chainPropagate: 'wildfire',
      };
    }
    if (currentSurface === 'metal_stake') {
      return {
        newSurface: 'red_hot_metal',
        surfaceDuration: 18,
        newCloud: currentCloud,
        cloudDuration: currentCloud === 'none' ? 0 : 5,
        reaction: 'superheat_metal',
        bonusDamage: 18,
      };
    }
    if (currentSurface === 'earth_pillar') {
      return {
        newSurface: 'molten_lava',
        surfaceDuration: 16,
        newCloud: currentCloud,
        cloudDuration: currentCloud === 'none' ? 0 : 5,
        reaction: 'molten_smelt',
        bonusDamage: 24,
      };
    }
    if (currentSurface === 'mud') {
      // Kiln firing! Mud bakes into solid kiln_stone, petrifying enemies standing in it!
      return {
        newSurface: 'kiln_stone',
        surfaceDuration: 18,
        newCloud: 'steam',
        cloudDuration: 6,
        reaction: 'kiln_petrify',
        bonusDamage: 36,
      };
    }
    if (currentSurface === 'water' || currentSurface === 'electrified_water') {
      return {
        newSurface: isDeepChasm ? 'water' : 'none',
        surfaceDuration: 0,
        newCloud: 'steam',
        cloudDuration: 10,
        reaction: 'steam_veil',
        bonusDamage: 10,
      };
    }
    return {
      newSurface: isDeepChasm ? 'water' : 'fire',
      surfaceDuration: isDeepChasm ? 0 : 8.5,
      newCloud: currentCloud,
      cloudDuration: currentCloud === 'none' ? 0 : 5,
      bonusDamage: 0,
    };
  }

  // === MATERIAL 3: WATER ===
  if (incoming === 'water') {
    if (currentSurface === 'red_hot_metal' || currentSurface === 'molten_lava') {
      // SIGNATURE REACTION: QUENCH EXPLOSION (骤冷淬火爆破!)
      return {
        newSurface: currentSurface === 'red_hot_metal' ? 'metal_stake' : 'kiln_stone',
        surfaceDuration: 18,
        newCloud: 'steam',
        cloudDuration: 11,
        reaction: 'quench_explosion',
        bonusDamage: 58,
        chainPropagate: 'quench_chain',
      };
    }
    if (currentSurface === 'vines' || currentSurface === 'overgrown_wood') {
      return {
        newSurface: 'overgrown_wood',
        surfaceDuration: isDeepChasm ? 40 : 28,
        newCloud: currentCloud,
        cloudDuration: currentCloud === 'none' ? 0 : 5,
        reaction: 'overgrowth',
        bonusDamage: 0,
        chainPropagate: 'overgrowth',
      };
    }
    if (currentSurface === 'earth_pillar' || currentSurface === 'kiln_stone') {
      return {
        newSurface: 'mud',
        surfaceDuration: 22,
        newCloud: currentCloud,
        cloudDuration: currentCloud === 'none' ? 0 : 5,
        reaction: 'quagmire',
        bonusDamage: 8,
      };
    }
    if (currentSurface === 'fire') {
      return {
        newSurface: 'water',
        surfaceDuration: isDeepChasm ? 0 : 18,
        newCloud: 'steam',
        cloudDuration: 11,
        reaction: 'steam_veil',
        bonusDamage: 8,
      };
    }
    return {
      newSurface: 'water',
      surfaceDuration: isDeepChasm ? 0 : 24,
      newCloud: currentCloud,
      cloudDuration: currentCloud === 'none' ? 0 : 5,
      bonusDamage: 0,
    };
  }

  // === MATERIAL 4: EARTH ===
  if (incoming === 'earth') {
    if (currentSurface === 'water' || currentSurface === 'electrified_water') {
      return {
        newSurface: isDeepChasm ? 'kiln_stone' : 'mud',
        surfaceDuration: isDeepChasm ? 28 : 22,
        newCloud: currentCloud === 'miasma' ? 'none' : currentCloud,
        cloudDuration: 0,
        reaction: 'quagmire',
        bonusDamage: 12,
      };
    }
    if (currentSurface === 'fire') {
      return {
        newSurface: 'molten_lava',
        surfaceDuration: 16,
        newCloud: currentCloud,
        cloudDuration: currentCloud === 'none' ? 0 : 5,
        reaction: 'molten_smelt',
        bonusDamage: 24,
      };
    }
    return {
      newSurface: 'earth_pillar',
      surfaceDuration: 24,
      newCloud: currentCloud === 'miasma' ? 'none' : currentCloud,
      cloudDuration: 0,
      bonusDamage: 0,
    };
  }

  // === MATERIAL 5: METAL ===
  if (currentSurface === 'vines' || currentSurface === 'overgrown_wood') {
    // Metal cleaves Wood -> Timber Shatter burst!
    return {
      newSurface: 'metal_stake',
      surfaceDuration: 22,
      newCloud: currentCloud,
      cloudDuration: currentCloud === 'none' ? 0 : 5,
      reaction: 'timber_shatter',
      bonusDamage: 44,
    };
  }
  if (currentSurface === 'fire' || currentSurface === 'molten_lava') {
    return {
      newSurface: 'red_hot_metal',
      surfaceDuration: 18,
      newCloud: currentCloud,
      cloudDuration: currentCloud === 'none' ? 0 : 5,
      reaction: 'superheat_metal',
      bonusDamage: 22,
    };
  }
  return {
    newSurface: 'metal_stake',
    surfaceDuration: 26,
    newCloud: currentCloud,
    cloudDuration: currentCloud === 'none' ? 0 : 5,
    bonusDamage: 0,
  };
}

export interface EntityHitResolution {
  damageMultiplier: number;
  appliedStatuses: Array<{ type: StatusType; duration: number }>;
  removedStatuses: StatusType[];
  triggeredReaction?: ReactionType;
}

/**
 * Resolves elemental damage + status synergies directly on an actor (player, companion, or enemy).
 */
export function resolveEntityElementalHit(
  activeStatuses: ReadonlySet<StatusType>,
  incoming: ElementType
): EntityHitResolution {
  let damageMultiplier = 1.0;
  const appliedStatuses: Array<{ type: StatusType; duration: number }> = [];
  const removedStatuses: StatusType[] = [];
  let triggeredReaction: ReactionType | undefined;

  switch (incoming) {
    case 'wood':
      appliedStatuses.push({ type: 'entangled', duration: 3.4 });
      if (activeStatuses.has('wet')) {
        damageMultiplier = 1.3;
        appliedStatuses.push({ type: 'entangled', duration: 4.8 });
        triggeredReaction = 'overgrowth';
      }
      break;

    case 'fire':
      if (activeStatuses.has('entangled')) {
        damageMultiplier = 1.95;
        removedStatuses.push('entangled');
        appliedStatuses.push({ type: 'burning', duration: 5.5 });
        triggeredReaction = 'wildfire';
      } else if (activeStatuses.has('mudded')) {
        damageMultiplier = 1.85;
        removedStatuses.push('mudded');
        appliedStatuses.push({ type: 'petrified', duration: 3.5 });
        triggeredReaction = 'kiln_petrify';
      } else if (activeStatuses.has('wet')) {
        damageMultiplier = 0.7;
        removedStatuses.push('wet');
        triggeredReaction = 'steam_veil';
      } else {
        appliedStatuses.push({ type: 'burning', duration: 4.0 });
        appliedStatuses.push({ type: 'scorched', duration: 5.0 });
      }
      break;

    case 'water':
      if (activeStatuses.has('scorched') || activeStatuses.has('burning')) {
        damageMultiplier = 1.9;
        removedStatuses.push('scorched', 'burning');
        triggeredReaction = 'quench_explosion';
      }
      appliedStatuses.push({ type: 'wet', duration: 7.5 });
      break;

    case 'earth':
      if (activeStatuses.has('wet')) {
        damageMultiplier = 1.35;
        removedStatuses.push('wet');
        appliedStatuses.push({ type: 'mudded', duration: 6.0 });
        triggeredReaction = 'quagmire';
      } else if (activeStatuses.has('burning')) {
        damageMultiplier = 1.45;
        appliedStatuses.push({ type: 'scorched', duration: 5.5 });
        triggeredReaction = 'molten_smelt';
      }
      break;

    case 'metal':
      if (activeStatuses.has('entangled')) {
        damageMultiplier = 2.1;
        removedStatuses.push('entangled');
        triggeredReaction = 'timber_shatter';
      } else if (activeStatuses.has('petrified')) {
        damageMultiplier = 1.75;
        removedStatuses.push('petrified');
        triggeredReaction = 'timber_shatter';
      }
      break;

    case 'wind':
      if (activeStatuses.has('burning') || activeStatuses.has('scorched')) {
        damageMultiplier = 1.7;
        appliedStatuses.push({ type: 'burning', duration: 4.5 });
        triggeredReaction = 'bellows_flare';
      }
      break;

    case 'lightning':
      if (activeStatuses.has('wet')) {
        damageMultiplier = 1.85;
        appliedStatuses.push({ type: 'stunned', duration: 2.8 });
        triggeredReaction = 'electro_conduction';
      } else if (activeStatuses.has('entangled')) {
        damageMultiplier = 1.55;
        removedStatuses.push('entangled');
        appliedStatuses.push({ type: 'burning', duration: 4.5 });
        triggeredReaction = 'sky_ignition';
      }
      break;
  }

  return {
    damageMultiplier,
    appliedStatuses,
    removedStatuses,
    triggeredReaction,
  };
}

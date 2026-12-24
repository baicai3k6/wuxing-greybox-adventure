import {
  AbilityDefinition,
  BaZiStrength,
  BaZiTierSpec,
  CloudType,
  ElementType,
  MaterialElement,
  OffhandArtifactId,
  OffhandArtifactSpec,
  ReactionType,
  SkillSpec,
  StatusType,
  SurfaceType,
} from '../types/game';

export const BAZI_TIERS: Record<BaZiStrength, BaZiTierSpec> = {
  extreme_strong: {
    id: 'extreme_strong',
    nameZh: '极强 · 专旺',
    shortTag: '伤害/范围极限爆发 · 易过热',
    damageMult: 1.42,
    fieldScale: 1.32,
    buffMult: 0.7,
    debuffMult: 0.8,
    artifactEfficiency: 0.85,
    overheatRisk: 1.6,
    epiphanyWeights: { damage: 2.2, field: 1.6, buff: 0.6, debuff: 0.7 },
  },
  strong: {
    id: 'strong',
    nameZh: '身强 · 偏旺',
    shortTag: '主力强攻 · 破韧范围俱佳',
    damageMult: 1.22,
    fieldScale: 1.15,
    buffMult: 0.9,
    debuffMult: 0.95,
    artifactEfficiency: 0.95,
    overheatRisk: 1.2,
    epiphanyWeights: { damage: 1.7, field: 1.3, buff: 0.9, debuff: 1.0 },
  },
  balanced: {
    id: 'balanced',
    nameZh: '中和 · 平衡',
    shortTag: '全能无反噬 · 法器借势最强',
    damageMult: 1.05,
    fieldScale: 1.05,
    buffMult: 1.08,
    debuffMult: 1.08,
    artifactEfficiency: 1.28,
    overheatRisk: 0.65,
    epiphanyWeights: { damage: 1.2, field: 1.2, buff: 1.2, debuff: 1.2 },
  },
  weak: {
    id: 'weak',
    nameZh: '身弱 · 精微',
    shortTag: '光环/引信大增 · 不误烧物资',
    damageMult: 0.82,
    fieldScale: 0.88,
    buffMult: 1.42,
    debuffMult: 1.38,
    artifactEfficiency: 1.05,
    overheatRisk: 0.45,
    epiphanyWeights: { damage: 0.8, field: 1.2, buff: 1.9, debuff: 1.8 },
  },
  extreme_weak: {
    id: 'extreme_weak',
    nameZh: '极弱 · 从势',
    shortTag: '极致引信/协同倍率 · 舍己从势',
    damageMult: 0.7,
    fieldScale: 0.82,
    buffMult: 1.58,
    debuffMult: 1.65,
    artifactEfficiency: 1.2,
    overheatRisk: 0.35,
    epiphanyWeights: { damage: 0.6, field: 1.0, buff: 2.1, debuff: 2.3 },
  },
};

export const BAZI_TIER_ORDER: BaZiStrength[] = [
  'extreme_strong',
  'strong',
  'balanced',
  'weak',
  'extreme_weak',
];

export const MATERIAL_ORDER: MaterialElement[] = ['fire', 'water', 'wood', 'earth', 'metal'];

/**
 * Finalized 2-char humble starter skills -> 4-char Mid-Combat Epiphany skills for all 5 Elements.
 */
export const ELEMENT_SKILLS: Record<MaterialElement, [SkillSpec, SkillSpec, SkillSpec, SkillSpec]> = {
  fire: [
    {
      slot: 1,
      category: 'damage',
      baseNameZh: '火弹',
      evolvedNameZh: '燎原炎浪',
      cooldown: 0.85,
      range: 16,
      radius: 2.2,
      baseDamage: 26,
      toughnessDamage: 14,
      projectileSpeed: 23,
      description: '抛射爆裂明火，点燃木藤、烤红金桩并烧硬泥沼。',
      evolvedDesc: '【顿悟升级】横扫宽幅扇形烈焰炎浪，大范围高伤并一次烤红多根金桩！',
    },
    {
      slot: 2,
      category: 'field',
      baseNameZh: '生火',
      evolvedNameZh: '断路火墙',
      cooldown: 1.4,
      range: 15,
      radius: 2.6,
      baseDamage: 14,
      toughnessDamage: 8,
      projectileSpeed: 0,
      description: '点燃持续火海（可点营火烤果），烤热场中实体。',
      evolvedDesc: '【顿悟升级】拉起横向 3D 断路火墙，封锁走位并可被风整道推进！',
    },
    {
      slot: 3,
      category: 'buff',
      baseNameZh: '暖火',
      evolvedNameZh: '浮游火灯',
      cooldown: 8.0,
      range: 0,
      radius: 9.0,
      baseDamage: 0,
      toughnessDamage: 0,
      projectileSpeed: 0,
      description: '全队 18 秒暖阳附火光环：防失温 + 武器附火 + 协同增伤。',
      evolvedDesc: '【顿悟升级】召唤脱手 3D 浮游火灯自动点射火星、回温并大幅增幅全队连招！',
    },
    {
      slot: 4,
      category: 'debuff',
      baseNameZh: '火印',
      evolvedNameZh: '赤炉烙印',
      cooldown: 2.4,
      range: 16,
      radius: 2.0,
      baseDamage: 16,
      toughnessDamage: 10,
      projectileSpeed: 28,
      description: '给目标贴上醒目【赤热引信】，让水队友直接触发单点骤冷淬爆！',
      evolvedDesc: '【顿悟升级】使精英/Boss 8 秒内全身化为移动赤热态，泼水削韧翻倍！',
    },
  ],
  water: [
    {
      slot: 1,
      category: 'damage',
      baseNameZh: '水箭',
      evolvedNameZh: '奔涌怒涛',
      cooldown: 0.85,
      range: 17,
      radius: 2.3,
      baseDamage: 22,
      toughnessDamage: 14,
      projectileSpeed: 25,
      description: '高压水流直伤，命中赤热金桩或火印目标立刻触发骤冷淬火爆破！',
      evolvedDesc: '【顿悟升级】推出宽幅奔涌水浪，沿途铺出导电水路并重创赤热目标！',
    },
    {
      slot: 2,
      category: 'field',
      baseNameZh: '引水',
      evolvedNameZh: '甘霖灵泉',
      cooldown: 1.35,
      range: 16,
      radius: 3.1,
      baseDamage: 8,
      toughnessDamage: 6,
      projectileSpeed: 0,
      description: '铺设 14 秒导电水洼，浇枯树结灵果、灭火降温、配木搭藤桥。',
      evolvedDesc: '【顿悟升级】立起 22 秒脱手 3D 甘霖灵泉，自动渗水、降温并持续治愈全队！',
    },
    {
      slot: 3,
      category: 'buff',
      baseNameZh: '水膜',
      evolvedNameZh: '净心甘露',
      cooldown: 8.5,
      range: 0,
      radius: 9.0,
      baseDamage: 0,
      toughnessDamage: 0,
      projectileSpeed: 0,
      description: '一键全队 18 秒水膜光环：抗热减伤 + 缓慢回血。',
      evolvedDesc: '【顿悟升级】瞬发大额群疗 + 驱散燃烧毒瘴 + 全队专注回复加速！',
    },
    {
      slot: 4,
      category: 'debuff',
      baseNameZh: '水渍',
      evolvedNameZh: '水蚀破甲',
      cooldown: 2.3,
      range: 16,
      radius: 2.4,
      baseDamage: 12,
      toughnessDamage: 8,
      projectileSpeed: 0,
      description: '强制挂【浸透】减速，哪怕在干地吃雷必感电、吃土必沾泥！',
      evolvedDesc: '【顿悟升级】大幅削弱雷抗与护甲，并把水洼敌群小幅聚拢！',
    },
  ],
  wood: [
    {
      slot: 1,
      category: 'damage',
      baseNameZh: '木刺',
      evolvedNameZh: '盘根穿刺浪',
      cooldown: 0.85,
      range: 16,
      radius: 2.1,
      baseDamage: 24,
      toughnessDamage: 12,
      projectileSpeed: 24,
      description: '青藤尖刺直伤，命中潮湿目标延伸额外生长。',
      evolvedDesc: '【顿悟升级】直线穿透荆棘浪，聚拢沿途敌人并铺出长条繁茂藤带！',
    },
    {
      slot: 2,
      category: 'field',
      baseNameZh: '长藤',
      evolvedNameZh: '青囊灵藤阵',
      cooldown: 1.4,
      range: 16,
      radius: 2.6,
      baseDamage: 10,
      toughnessDamage: 6,
      projectileSpeed: 0,
      description: '生出 14 秒灵藤毯；落水疯长成可通行藤桥与回血领域。',
      evolvedDesc: '【顿悟升级】大范围繁茂灵藤，大幅提升回血与野火/断木引爆规模！',
    },
    {
      slot: 3,
      category: 'buff',
      baseNameZh: '生机',
      evolvedNameZh: '枯木逢春诀',
      cooldown: 8.5,
      range: 0,
      radius: 9.0,
      baseDamage: 0,
      toughnessDamage: 0,
      projectileSpeed: 0,
      description: '全队 20 秒生机光环：持续缓回血 + 移速提升 + 减缓饥饿。',
      evolvedDesc: '【顿悟升级】瞬间大回血 + 驱散毒瘴 + 全队高额再生光环！',
    },
    {
      slot: 4,
      category: 'debuff',
      baseNameZh: '缠足',
      evolvedNameZh: '缚龙绞杀藤',
      cooldown: 2.5,
      range: 16,
      radius: 2.3,
      baseDamage: 14,
      toughnessDamage: 10,
      projectileSpeed: 0,
      description: '青藤缠绕挂【木缚】引信，吃火野火燎原、吃金断木暴击！',
      evolvedDesc: '【顿悟升级】强力群体藤牢缠绕，挨打时反哺我方气血与专注！',
    },
  ],
  earth: [
    {
      slot: 1,
      category: 'damage',
      baseNameZh: '飞石',
      evolvedNameZh: '裂地重震',
      cooldown: 0.9,
      range: 15,
      radius: 2.2,
      baseDamage: 26,
      toughnessDamage: 18,
      projectileSpeed: 21,
      description: '重岩钝击高削韧，对陶化石封目标造成额外脆化暴击。',
      evolvedDesc: '【顿悟升级】大范围震地波，高额削韧并震飞外围杂兵撞向石柱！',
    },
    {
      slot: 2,
      category: 'field',
      baseNameZh: '起土',
      evolvedNameZh: '地裂宽墙',
      cooldown: 1.5,
      range: 15,
      radius: 2.2,
      baseDamage: 14,
      toughnessDamage: 12,
      projectileSpeed: 0,
      description: '干地立 3D 土柱(上限2，挡弹道/绝对绝缘防雷暴)；落水化泥沼！',
      evolvedDesc: '【顿悟升级】立起高血量加固玄武岩柱，扩大绝缘安全区并震伤周遭！',
    },
    {
      slot: 3,
      category: 'buff',
      baseNameZh: '岩甲',
      evolvedNameZh: '厚土载物阵',
      cooldown: 9.0,
      range: 0,
      radius: 9.0,
      baseDamage: 0,
      toughnessDamage: 0,
      projectileSpeed: 0,
      description: '全队 20 秒岩甲护盾，大幅降低受到的直伤并提升抗打断。',
      evolvedDesc: '【顿悟升级】超厚玄武护盾 + 修复附近己方土柱耐久！',
    },
    {
      slot: 4,
      category: 'debuff',
      baseNameZh: '泥印',
      evolvedNameZh: '负岳重压印',
      cooldown: 2.4,
      range: 15,
      radius: 2.5,
      baseDamage: 12,
      toughnessDamage: 10,
      projectileSpeed: 0,
      description: '糊上沉重湿泥挂【沾泥】重减速，干地吃火也能单点陶化石封！',
      evolvedDesc: '【顿悟升级】巨幅减速并压制韧性恢复，陶化石封后易伤翻倍！',
    },
  ],
  metal: [
    {
      slot: 1,
      category: 'damage',
      baseNameZh: '金刃',
      evolvedNameZh: '回旋金轮斩',
      cooldown: 0.85,
      range: 16,
      radius: 2.1,
      baseDamage: 28,
      toughnessDamage: 16,
      projectileSpeed: 27,
      description: '凌厉青铜飞刃，对木缚/陶化石封/破防目标打出高倍率处决！',
      evolvedDesc: '【顿悟升级】大范围金轮穿透横扫，绞碎沿途藤蔓爆出漫天断木飞刺！',
    },
    {
      slot: 2,
      category: 'field',
      baseNameZh: '立桩',
      evolvedNameZh: '青铜剑阵',
      cooldown: 1.35,
      range: 16,
      radius: 1.8,
      baseDamage: 18,
      toughnessDamage: 12,
      projectileSpeed: 0,
      description: '钉入 3D 青铜金桩(上限4)：跨干地导电中继 + 烤红触发淬爆！',
      evolvedDesc: '【顿悟升级】一次钉入双联青铜桩，导电半径扩大并增强淬爆威力！',
    },
    {
      slot: 3,
      category: 'buff',
      baseNameZh: '锋刃',
      evolvedNameZh: '金钟锋锐诀',
      cooldown: 8.5,
      range: 0,
      radius: 9.0,
      baseDamage: 0,
      toughnessDamage: 0,
      projectileSpeed: 0,
      description: '全队 20 秒武器镀金光环：全队破甲与削韧大幅提升！',
      evolvedDesc: '【顿悟升级】全队高额破甲削韧 + 短时金钟反伤减伤！',
    },
    {
      slot: 4,
      category: 'debuff',
      baseNameZh: '金针',
      evolvedNameZh: '碎甲导金印',
      cooldown: 2.3,
      range: 16,
      radius: 1.8,
      baseDamage: 16,
      toughnessDamage: 12,
      projectileSpeed: 30,
      description: '细针钉入挂【导金/破甲】，让目标自身成为移动导电体！',
      evolvedDesc: '【顿悟升级】重创霸体护甲，使目标承受的淬爆与雷网伤害暴增！',
    },
  ],
};

export const OFFHAND_ARTIFACTS: Record<OffhandArtifactId, OffhandArtifactSpec> = {
  wind_fan: {
    id: 'wind_fan',
    nameZh: '羽扇（借风）',
    element: 'wind',
    skillNameZh: '吹风',
    cooldown: 1.15,
    radius: 3.6,
    range: 16,
    damage: 12,
    toughnessDamage: 12,
    description: '借势御风：吹飞敌人撞土柱/金桩重创、推移蒸汽/毒瘴、对火海触发鼓风炉爆！',
  },
  thunder_wood: {
    id: 'thunder_wood',
    nameZh: '雷击木（借雷）',
    element: 'lightning',
    skillNameZh: '引雷',
    cooldown: 1.25,
    radius: 2.2,
    range: 18,
    damage: 26,
    toughnessDamage: 22,
    description: '借势引雷：0.05s 瞬时贯通水洼+青铜金桩+蒸汽云立体雷网，遇土柱绝缘！',
  },
  water_jade: {
    id: 'water_jade',
    nameZh: '引水玉（借水）',
    element: 'water',
    skillNameZh: '借水',
    cooldown: 1.2,
    radius: 2.7,
    range: 16,
    damage: 12,
    toughnessDamage: 10,
    description: '借势洒水：单人即可触发赤金淬火爆破、浇枯树结灵果、灭火降温！',
  },
  fire_talisman: {
    id: 'fire_talisman',
    nameZh: '火折符（借火）',
    element: 'fire',
    skillNameZh: '借火',
    cooldown: 1.15,
    radius: 2.2,
    range: 16,
    damage: 20,
    toughnessDamage: 10,
    description: '借势点火：随时点营火、烤红金桩、把泥沼窑烧石化或引燃藤蔓！',
  },
  bronze_spike: {
    id: 'bronze_spike',
    nameZh: '青铜钉（借金）',
    element: 'metal',
    skillNameZh: '借桩',
    cooldown: 1.35,
    radius: 1.8,
    range: 15,
    damage: 20,
    toughnessDamage: 14,
    description: '借势立桩：打入 3D 青铜金桩，单人铺设烤红淬爆与导电中继点！',
  },
  earth_seal: {
    id: 'earth_seal',
    nameZh: '镇岳印（借土）',
    element: 'earth',
    skillNameZh: '借土',
    cooldown: 1.5,
    radius: 2.0,
    range: 15,
    damage: 14,
    toughnessDamage: 12,
    description: '借势起土：干地立 3D 绝缘土柱硬抗 Boss 雷暴，落水直接成泥沼！',
  },
  vine_charm: {
    id: 'vine_charm',
    nameZh: '青藤符（借木）',
    element: 'wood',
    skillNameZh: '借藤',
    cooldown: 1.3,
    radius: 2.4,
    range: 15,
    damage: 12,
    toughnessDamage: 8,
    description: '借势生藤：缠绕敌人、落水搭出可通行藤桥并回血！',
  },
};

export const OFFHAND_ORDER: OffhandArtifactId[] = [
  'wind_fan',
  'thunder_wood',
  'water_jade',
  'fire_talisman',
  'bronze_spike',
  'earth_seal',
  'vine_charm',
];

export const ABILITIES: Record<ElementType, AbilityDefinition> = {
  wood: {
    id: 'wood',
    category: 'material',
    keyLabel: '木',
    nameZh: '木 · 灵藤',
    nameEn: 'Wood',
    cooldown: 0.9,
    radius: 2.4,
    range: 16,
    projectileSpeed: 22,
    baseDamage: 14,
    color: 0x3f9c4e,
    cssColor: '#4ade80',
    shortTag: '缠绕 · 搭藤桥 · 野火燃料',
    description: '生出3D灵藤缠绕敌人；浇水疯长成藤桥与回血域；遇火燎原、遇金飞刺。',
  },
  fire: {
    id: 'fire',
    category: 'material',
    keyLabel: '火',
    nameZh: '火 · 熔焰',
    nameEn: 'Fire',
    cooldown: 0.8,
    radius: 2.2,
    range: 16,
    projectileSpeed: 23,
    baseDamage: 24,
    color: 0xff6b2b,
    cssColor: '#fb923c',
    shortTag: '燎原 · 烤红金桩 · 窑烧石化',
    description: '点燃木藤与营火；烤红金桩触发赤热态；窑烧泥沼石化定身。',
  },
  water: {
    id: 'water',
    category: 'material',
    keyLabel: '水',
    nameZh: '水 · 甘霖',
    nameEn: 'Water',
    cooldown: 0.9,
    radius: 3.0,
    range: 17,
    projectileSpeed: 0,
    baseDamage: 12,
    color: 0x38bdf8,
    cssColor: '#38bdf8',
    shortTag: '骤冷淬爆 · 导电 · 催熟',
    description: '浇向赤热金桩/熔岩/过载Boss触发骤冷淬火爆破；铺水导电与搭藤桥。',
  },
  earth: {
    id: 'earth',
    category: 'material',
    keyLabel: '土',
    nameZh: '土 · 岩脉',
    nameEn: 'Earth',
    cooldown: 1.2,
    radius: 2.1,
    range: 15,
    projectileSpeed: 0,
    baseDamage: 18,
    color: 0xb08968,
    cssColor: '#d4a373',
    shortTag: '干地立柱绝缘 · 落水化泥沼',
    description: '干地立3D土柱(上限2，挡弹道/绝对绝缘)；落水洼化为泥沼。',
  },
  metal: {
    id: 'metal',
    category: 'material',
    keyLabel: '金',
    nameZh: '金 · 青铜桩',
    nameEn: 'Metal',
    cooldown: 0.95,
    radius: 1.9,
    range: 16,
    projectileSpeed: 27,
    baseDamage: 26,
    color: 0xd4af37,
    cssColor: '#eab308',
    shortTag: '立桩导电(上限4) · 斩木处决',
    description: '钉入3D青铜金桩(上限4)充当导电中继与赤热引信；金克木断木飞刺。',
  },
  wind: {
    id: 'wind',
    category: 'force',
    keyLabel: '风',
    nameZh: '风 · 御风势',
    nameEn: 'Wind',
    cooldown: 1.0,
    radius: 3.5,
    range: 16,
    projectileSpeed: 0,
    baseDamage: 12,
    color: 0x5eead4,
    cssColor: '#5eead4',
    shortTag: '吹飞撞柱 · 鼓风热浪 · 推雾',
    description: '吹飞敌人撞土柱/金桩重创削韧；顺风扩火成热浪云；推移蒸汽与毒瘴。',
  },
  lightning: {
    id: 'lightning',
    category: 'force',
    keyLabel: '雷',
    nameZh: '雷 · 引雷势',
    nameEn: 'Lightning',
    cooldown: 1.1,
    radius: 2.2,
    range: 18,
    projectileSpeed: 0,
    baseDamage: 26,
    color: 0xfef08a,
    cssColor: '#fde047',
    shortTag: '全网导电 · 天雷引火 · 遇土绝缘',
    description: '沿水洼+青铜金桩+蒸汽云0.05s瞬时全网感电麻痹；遇土柱绝缘截断。',
  },
};

export interface SurfaceReactionOutcome {
  newSurface: SurfaceType;
  surfaceDuration: number;
  newCloud: CloudType;
  cloudDuration: number;
  reaction?: ReactionType;
  bonusDamage: number;
  toughnessDamage: number;
  chainPropagate?:
    | 'wildfire'
    | 'overgrowth'
    | 'conduct_lightning'
    | 'quench_chain'
    | 'bellows_spread';
}

export const REACTION_META: Record<
  ReactionType,
  { labelZh: string; color: number; cssColor: string; focusRestore: number; toughnessDamage: number }
> = {
  quench_explosion: {
    labelZh: '💥 骤冷淬火爆破!',
    color: 0xf97316,
    cssColor: '#fb923c',
    focusRestore: 22,
    toughnessDamage: 48,
  },
  wildfire: {
    labelZh: '🔥 木生火 · 野火燎原!',
    color: 0xff5a1f,
    cssColor: '#ff7849',
    focusRestore: 14,
    toughnessDamage: 20,
  },
  overgrowth: {
    labelZh: '🌿 水生木 · 灵藤繁茂!',
    color: 0x22c55e,
    cssColor: '#4ade80',
    focusRestore: 10,
    toughnessDamage: 8,
  },
  timber_shatter: {
    labelZh: '⚔️ 金克木 · 断木飞刺!',
    color: 0xeab308,
    cssColor: '#facc15',
    focusRestore: 16,
    toughnessDamage: 36,
  },
  superheat_metal: {
    labelZh: '♨️ 火克金 · 赤热灼金!',
    color: 0xef4444,
    cssColor: '#f87171',
    focusRestore: 10,
    toughnessDamage: 12,
  },
  molten_smelt: {
    labelZh: '🌋 火生土 · 熔岩地裂!',
    color: 0xea580c,
    cssColor: '#fb923c',
    focusRestore: 10,
    toughnessDamage: 16,
  },
  quagmire: {
    labelZh: '🟤 土克水 · 沉重泥沼!',
    color: 0x92400e,
    cssColor: '#d97706',
    focusRestore: 8,
    toughnessDamage: 10,
  },
  kiln_petrify: {
    labelZh: '🧱 窑火烧结 · 陶化石封!',
    color: 0xd97706,
    cssColor: '#fbbf24',
    focusRestore: 18,
    toughnessDamage: 32,
  },
  bellows_flare: {
    labelZh: '🌪️ 鼓风炉爆 · 热浪狂飙!',
    color: 0xf59e0b,
    cssColor: '#fbbf24',
    focusRestore: 16,
    toughnessDamage: 24,
  },
  electro_conduction: {
    labelZh: '⚡ 立体金水雷网!',
    color: 0xfde047,
    cssColor: '#fef08a',
    focusRestore: 16,
    toughnessDamage: 34,
  },
  sky_ignition: {
    labelZh: '🌩️ 天雷引火!',
    color: 0xf97316,
    cssColor: '#fdba74',
    focusRestore: 12,
    toughnessDamage: 18,
  },
  steam_veil: {
    labelZh: '💨 水火相激 · 蒸汽云雾!',
    color: 0xe2e8f0,
    cssColor: '#e2e8f0',
    focusRestore: 8,
    toughnessDamage: 6,
  },
  miasma_clear: {
    labelZh: '🍃 清风散瘴!',
    color: 0x5eead4,
    cssColor: '#5eead4',
    focusRestore: 8,
    toughnessDamage: 0,
  },
  earth_plug: {
    labelZh: '🪨 筑土封瘴!',
    color: 0xd4a373,
    cssColor: '#d4a373',
    focusRestore: 12,
    toughnessDamage: 0,
  },
  wall_slam: {
    labelZh: '💥 撞柱重创!',
    color: 0x5eead4,
    cssColor: '#5eead4',
    focusRestore: 16,
    toughnessDamage: 38,
  },
};

/**
 * Pure deterministic Ground Surface + Air Cloud interaction resolver (GDD 7.2 & 7.3).
 * Lifecycles strictly follow GDD 7.5: Water/Mud/Vines=14s, Fire/Steam=8s, Electrified=4s, Kiln=16s.
 */
export function resolveSurfaceInteraction(
  currentSurface: SurfaceType,
  currentCloud: CloudType,
  incoming: ElementType,
  isDeepChasm: boolean
): SurfaceReactionOutcome {
  if (incoming === 'wind') {
    if (currentCloud === 'miasma') {
      return {
        newSurface: currentSurface,
        surfaceDuration: currentSurface === 'none' ? 0 : 10,
        newCloud: 'none',
        cloudDuration: 0,
        reaction: 'miasma_clear',
        bonusDamage: 6,
        toughnessDamage: 0,
      };
    }
    if (currentSurface === 'fire' || currentSurface === 'molten_lava') {
      return {
        newSurface: currentSurface,
        surfaceDuration: 8,
        newCloud: 'heatwave',
        cloudDuration: 5,
        reaction: 'bellows_flare',
        bonusDamage: 36,
        toughnessDamage: 24,
        chainPropagate: 'bellows_spread',
      };
    }
    return {
      newSurface: currentSurface,
      surfaceDuration: currentSurface === 'none' ? 0 : 10,
      newCloud: currentCloud,
      cloudDuration: currentCloud === 'none' ? 0 : 6,
      bonusDamage: 0,
      toughnessDamage: 0,
    };
  }

  if (incoming === 'lightning') {
    if (currentSurface === 'kiln_stone') {
      return {
        newSurface: currentSurface,
        surfaceDuration: 16,
        newCloud: currentCloud,
        cloudDuration: currentCloud === 'none' ? 0 : 5,
        bonusDamage: 0,
        toughnessDamage: 0,
      };
    }
    if (
      currentSurface === 'water' ||
      currentSurface === 'electrified_water' ||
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
      return {
        newSurface: nextSurf,
        surfaceDuration: nextSurf === 'electrified_water' ? 4.5 : 10,
        newCloud: nextCloud,
        cloudDuration: nextCloud === 'electrified_steam' ? 4.5 : 0,
        reaction: 'electro_conduction',
        bonusDamage: 36,
        toughnessDamage: 34,
        chainPropagate: 'conduct_lightning',
      };
    }
    if (currentSurface === 'vines' || currentSurface === 'overgrown_wood') {
      return {
        newSurface: isDeepChasm ? 'water' : 'fire',
        surfaceDuration: isDeepChasm ? 0 : 8,
        newCloud: currentCloud,
        cloudDuration: currentCloud === 'none' ? 0 : 5,
        reaction: 'sky_ignition',
        bonusDamage: 32,
        toughnessDamage: 18,
        chainPropagate: 'wildfire',
      };
    }
    return {
      newSurface: currentSurface,
      surfaceDuration: currentSurface === 'none' ? 0 : 10,
      newCloud: currentCloud,
      cloudDuration: currentCloud === 'none' ? 0 : 5,
      bonusDamage: 0,
      toughnessDamage: 0,
    };
  }

  if (incoming === 'wood') {
    if (currentSurface === 'water' || currentSurface === 'electrified_water') {
      return {
        newSurface: 'overgrown_wood',
        surfaceDuration: isDeepChasm ? 36 : 16,
        newCloud: currentCloud,
        cloudDuration: currentCloud === 'none' ? 0 : 5,
        reaction: 'overgrowth',
        bonusDamage: 0,
        toughnessDamage: 8,
        chainPropagate: 'overgrowth',
      };
    }
    if (currentSurface === 'fire' || currentSurface === 'molten_lava') {
      return {
        newSurface: 'fire',
        surfaceDuration: 8.5,
        newCloud: currentCloud,
        cloudDuration: currentCloud === 'none' ? 0 : 5,
        reaction: 'wildfire',
        bonusDamage: 34,
        toughnessDamage: 20,
        chainPropagate: 'wildfire',
      };
    }
    return {
      newSurface: 'vines',
      surfaceDuration: isDeepChasm ? 28 : 14,
      newCloud: currentCloud,
      cloudDuration: currentCloud === 'none' ? 0 : 5,
      bonusDamage: 0,
      toughnessDamage: 0,
    };
  }

  if (incoming === 'fire') {
    if (currentSurface === 'vines' || currentSurface === 'overgrown_wood') {
      return {
        newSurface: isDeepChasm ? 'water' : 'fire',
        surfaceDuration: isDeepChasm ? 0 : 8.5,
        newCloud: 'none',
        cloudDuration: 0,
        reaction: 'wildfire',
        bonusDamage: currentSurface === 'overgrown_wood' ? 48 : 36,
        toughnessDamage: 22,
        chainPropagate: 'wildfire',
      };
    }
    if (currentSurface === 'mud') {
      return {
        newSurface: 'kiln_stone',
        surfaceDuration: 16,
        newCloud: 'steam',
        cloudDuration: 6,
        reaction: 'kiln_petrify',
        bonusDamage: 38,
        toughnessDamage: 32,
      };
    }
    if (currentSurface === 'water' || currentSurface === 'electrified_water') {
      return {
        newSurface: isDeepChasm ? 'water' : 'none',
        surfaceDuration: 0,
        newCloud: 'steam',
        cloudDuration: 8.5,
        reaction: 'steam_veil',
        bonusDamage: 12,
        toughnessDamage: 6,
      };
    }
    return {
      newSurface: isDeepChasm ? 'water' : 'fire',
      surfaceDuration: isDeepChasm ? 0 : 8,
      newCloud: currentCloud,
      cloudDuration: currentCloud === 'none' ? 0 : 5,
      bonusDamage: 0,
      toughnessDamage: 0,
    };
  }

  if (incoming === 'water') {
    if (currentSurface === 'molten_lava') {
      return {
        newSurface: 'kiln_stone',
        surfaceDuration: 16,
        newCloud: 'steam',
        cloudDuration: 9,
        reaction: 'quench_explosion',
        bonusDamage: 60,
        toughnessDamage: 48,
        chainPropagate: 'quench_chain',
      };
    }
    if (currentSurface === 'vines' || currentSurface === 'overgrown_wood') {
      return {
        newSurface: 'overgrown_wood',
        surfaceDuration: isDeepChasm ? 36 : 16,
        newCloud: currentCloud,
        cloudDuration: currentCloud === 'none' ? 0 : 5,
        reaction: 'overgrowth',
        bonusDamage: 0,
        toughnessDamage: 8,
        chainPropagate: 'overgrowth',
      };
    }
    if (currentSurface === 'fire') {
      return {
        newSurface: isDeepChasm ? 'water' : 'none',
        surfaceDuration: 0,
        newCloud: 'steam',
        cloudDuration: 8.5,
        reaction: 'steam_veil',
        bonusDamage: 10,
        toughnessDamage: 6,
      };
    }
    return {
      newSurface: 'water',
      surfaceDuration: isDeepChasm ? 0 : 14,
      newCloud: currentCloud,
      cloudDuration: currentCloud === 'none' ? 0 : 5,
      bonusDamage: 0,
      toughnessDamage: 0,
    };
  }

  if (incoming === 'earth') {
    if (currentSurface === 'water' || currentSurface === 'electrified_water') {
      return {
        newSurface: isDeepChasm ? 'kiln_stone' : 'mud',
        surfaceDuration: isDeepChasm ? 22 : 14,
        newCloud: currentCloud === 'miasma' ? 'none' : currentCloud,
        cloudDuration: 0,
        reaction: 'quagmire',
        bonusDamage: 12,
        toughnessDamage: 10,
      };
    }
    if (currentSurface === 'fire') {
      return {
        newSurface: 'molten_lava',
        surfaceDuration: 12,
        newCloud: currentCloud,
        cloudDuration: currentCloud === 'none' ? 0 : 5,
        reaction: 'molten_smelt',
        bonusDamage: 24,
        toughnessDamage: 16,
      };
    }
    return {
      newSurface: currentSurface,
      surfaceDuration: currentSurface === 'none' ? 0 : 12,
      newCloud: currentCloud === 'miasma' ? 'none' : currentCloud,
      cloudDuration: 0,
      bonusDamage: 0,
      toughnessDamage: 0,
    };
  }

  // METAL on surface
  if (currentSurface === 'vines' || currentSurface === 'overgrown_wood') {
    return {
      newSurface: 'none',
      surfaceDuration: 0,
      newCloud: currentCloud,
      cloudDuration: currentCloud === 'none' ? 0 : 5,
      reaction: 'timber_shatter',
      bonusDamage: 46,
      toughnessDamage: 36,
    };
  }
  return {
    newSurface: currentSurface,
    surfaceDuration: currentSurface === 'none' ? 0 : 12,
    newCloud: currentCloud,
    cloudDuration: currentCloud === 'none' ? 0 : 5,
    bonusDamage: 0,
    toughnessDamage: 0,
  };
}

export interface EntityHitResolution {
  damageMultiplier: number;
  bonusToughnessDamage: number;
  appliedStatuses: Array<{ type: StatusType; duration: number }>;
  removedStatuses: StatusType[];
  triggeredReaction?: ReactionType;
}

export function resolveEntityElementalHit(
  activeStatuses: ReadonlySet<StatusType>,
  incoming: ElementType
): EntityHitResolution {
  let damageMultiplier = 1.0;
  let bonusToughnessDamage = 0;
  const appliedStatuses: Array<{ type: StatusType; duration: number }> = [];
  const removedStatuses: StatusType[] = [];
  let triggeredReaction: ReactionType | undefined;

  switch (incoming) {
    case 'wood':
      appliedStatuses.push({ type: 'entangled', duration: 3.4 });
      if (activeStatuses.has('wet')) {
        damageMultiplier = 1.3;
        appliedStatuses.push({ type: 'entangled', duration: 4.6 });
        triggeredReaction = 'overgrowth';
      }
      break;

    case 'fire':
      if (activeStatuses.has('entangled')) {
        damageMultiplier = 1.95;
        bonusToughnessDamage = 18;
        removedStatuses.push('entangled');
        appliedStatuses.push({ type: 'burning', duration: 5.5 });
        triggeredReaction = 'wildfire';
      } else if (activeStatuses.has('mudded')) {
        damageMultiplier = 1.9;
        bonusToughnessDamage = 28;
        removedStatuses.push('mudded');
        appliedStatuses.push({ type: 'petrified', duration: 3.5 });
        triggeredReaction = 'kiln_petrify';
      } else if (activeStatuses.has('wet')) {
        damageMultiplier = 0.8;
        removedStatuses.push('wet');
        triggeredReaction = 'steam_veil';
      } else {
        appliedStatuses.push({ type: 'burning', duration: 4.0 });
        appliedStatuses.push({ type: 'scorched', duration: 6.0 });
      }
      break;

    case 'water':
      if (activeStatuses.has('scorched') || activeStatuses.has('burning')) {
        damageMultiplier = 2.05;
        bonusToughnessDamage = 44;
        removedStatuses.push('scorched', 'burning');
        triggeredReaction = 'quench_explosion';
      }
      appliedStatuses.push({ type: 'wet', duration: 6.0 });
      break;

    case 'earth':
      if (activeStatuses.has('wet')) {
        damageMultiplier = 1.35;
        bonusToughnessDamage = 12;
        removedStatuses.push('wet');
        appliedStatuses.push({ type: 'mudded', duration: 6.0 });
        triggeredReaction = 'quagmire';
      } else if (activeStatuses.has('petrified')) {
        damageMultiplier = 1.65;
        bonusToughnessDamage = 20;
      } else if (activeStatuses.has('burning')) {
        damageMultiplier = 1.45;
        appliedStatuses.push({ type: 'scorched', duration: 5.5 });
        triggeredReaction = 'molten_smelt';
      }
      break;

    case 'metal':
      if (activeStatuses.has('entangled')) {
        damageMultiplier = 2.15;
        bonusToughnessDamage = 34;
        removedStatuses.push('entangled');
        triggeredReaction = 'timber_shatter';
      } else if (activeStatuses.has('petrified')) {
        damageMultiplier = 1.85;
        bonusToughnessDamage = 26;
        removedStatuses.push('petrified');
        triggeredReaction = 'timber_shatter';
      }
      break;

    case 'wind':
      if (activeStatuses.has('burning') || activeStatuses.has('scorched')) {
        damageMultiplier = 1.75;
        bonusToughnessDamage = 22;
        appliedStatuses.push({ type: 'burning', duration: 4.5 });
        triggeredReaction = 'bellows_flare';
      }
      break;

    case 'lightning':
      if (activeStatuses.has('wet') || activeStatuses.has('conductive')) {
        damageMultiplier = 1.9;
        bonusToughnessDamage = 32;
        appliedStatuses.push({ type: 'stunned', duration: 2.8 });
        triggeredReaction = 'electro_conduction';
      } else if (activeStatuses.has('entangled')) {
        damageMultiplier = 1.55;
        bonusToughnessDamage = 16;
        removedStatuses.push('entangled');
        appliedStatuses.push({ type: 'burning', duration: 4.5 });
        triggeredReaction = 'sky_ignition';
      }
      break;
  }

  return {
    damageMultiplier,
    bonusToughnessDamage,
    appliedStatuses,
    removedStatuses,
    triggeredReaction,
  };
}

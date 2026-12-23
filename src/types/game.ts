export type ElementType =
  | 'wood'
  | 'fire'
  | 'water'
  | 'earth'
  | 'metal'
  | 'wind'
  | 'lightning';

export type ElementCategory = 'material' | 'force';

export type SurfaceType =
  | 'none'
  | 'water'
  | 'vines'
  | 'overgrown_wood'
  | 'fire'
  | 'earth_pillar'
  | 'mud'
  | 'kiln_stone'
  | 'molten_lava'
  | 'metal_stake'
  | 'red_hot_metal'
  | 'electrified_water';

export type CloudType = 'none' | 'steam' | 'electrified_steam' | 'miasma';

export type StatusType =
  | 'wet'
  | 'burning'
  | 'entangled'
  | 'mudded'
  | 'petrified'
  | 'stunned'
  | 'scorched';

export type ReactionType =
  | 'wildfire'          // 木 + 火：野火燎原
  | 'overgrowth'        // 木 + 水：水生木（疯长藤桥/生机领域）
  | 'timber_shatter'    // 木 + 金：金克木（断木飞刺暴击）
  | 'quench_explosion'  // 赤金/熔岩 + 水：骤冷淬火爆破！
  | 'superheat_metal'   // 金 + 火：火克金（赤热灼金）
  | 'molten_smelt'      // 土 + 火：火生土（熔岩地裂）
  | 'quagmire'          // 土 + 水：土克水（泥沼陷足）
  | 'kiln_petrify'      // 泥沼 + 火：窑火烧结石化！
  | 'bellows_flare'     // 火/赤金/熔岩 + 风：鼓风炉爆！
  | 'electro_conduction'// 金/水/蒸汽 + 雷：立体金水雷网！
  | 'sky_ignition'      // 木 + 雷：天雷引火
  | 'steam_veil'        // 火 + 水：蒸汽升腾
  | 'miasma_clear'      // 毒瘴 + 风：清风散瘴
  | 'earth_plug';       // 毒瘴泉眼 + 土：筑土封瘴

export type SquadCommand = 'combo' | 'focus' | 'follow';

export type ZoneId = 'camp' | 'chasm' | 'miasma_yard' | 'crucible';

export interface AbilityDefinition {
  id: ElementType;
  category: ElementCategory;
  keyLabel: string;
  nameZh: string;
  nameEn: string;
  cooldown: number;
  radius: number;
  range: number;
  projectileSpeed: number; // 0 = instant targeted cast
  baseDamage: number;
  color: number;
  cssColor: string;
  shortTag: string;
  description: string;
}

export interface SurfaceCell {
  gx: number;
  gz: number;
  isDeepChasm: boolean; // Impassable ravine/river unless bridged by overgrown_wood or kiln_stone
  isBlocked: boolean;
  surface: SurfaceType;
  surfaceTimer: number; // <= 0 means permanent
  cloud: CloudType;
  cloudTimer: number;
}

export interface ReactionEvent {
  type: ReactionType;
  gx: number;
  gz: number;
  worldX: number;
  worldZ: number;
  damage: number;
  radius: number;
  chainCount: number;
  labelZh: string;
  color: number;
}

export interface ChainPreviewResult {
  cells: Array<{
    gx: number;
    gz: number;
    kind: 'impact' | 'chain' | 'bridge' | 'conduct' | 'quench' | 'wind';
  }>;
  reactions: ReactionType[];
  estimatedTargets: number;
  conduitsReached: number;
  summaryText: string;
}

export interface StatusEffect {
  type: StatusType;
  remaining: number;
  tickAccum: number;
}

export interface SurvivalState {
  bodyTempC: number; // Ideal 36.8°C. <34.5 hypothermia, >39.5 heatstroke
  ambientTempC: number;
  hunger: number; // 0..100
  rawFruits: number;
  roastedFruits: number;
  timeOfDay: number; // 0..24 hours (starts 14:30 afternoon so evening chill arrives naturally!)
  nearCampfire: boolean;
}

export interface ObjectiveItem {
  id: string;
  text: string;
  completed: boolean;
  active: boolean;
}

export interface GameStats {
  reactionsTriggered: number;
  quenchExplosions: number;
  wildfires: number;
  electroChains: number;
  kilnPetrifies: number;
  bellowsFlares: number;
  enemiesDefeated: number;
  companionsRecruited: number;
  fruitsRoasted: number;
  elapsedSeconds: number;
}

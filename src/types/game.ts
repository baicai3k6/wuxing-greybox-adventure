export type MaterialElement = 'wood' | 'fire' | 'water' | 'earth' | 'metal';
export type ForceElement = 'wind' | 'lightning';
export type ElementType = MaterialElement | ForceElement;
export type ElementCategory = 'material' | 'force';

export type BaZiStrength =
  | 'extreme_strong' // 极强（从强/专旺）
  | 'strong'         // 身强
  | 'balanced'       // 中和
  | 'weak'           // 身弱
  | 'extreme_weak';  // 极弱（从弱）

export type SkillCategory = 'damage' | 'field' | 'buff' | 'debuff';

export type OffhandArtifactId =
  | 'wind_fan'      // 羽扇 · 借风势
  | 'thunder_wood'  // 雷击木 · 借雷势
  | 'water_jade'    // 引水玉 · 借水
  | 'fire_talisman' // 火折符 · 借火
  | 'bronze_spike'  // 青铜钉 · 借金
  | 'earth_seal'    // 镇岳印 · 借土
  | 'vine_charm';   // 青藤符 · 借木

export type SurfaceType =
  | 'none'
  | 'water'
  | 'vines'
  | 'overgrown_wood'
  | 'fire'
  | 'mud'
  | 'kiln_stone'
  | 'molten_lava'
  | 'electrified_water';

export type CloudType = 'none' | 'steam' | 'electrified_steam' | 'miasma' | 'heatwave';

export type ConstructType = 'metal_stake' | 'earth_pillar' | 'hearth_lantern' | 'spirit_spring';

export type StatusType =
  | 'wet'
  | 'burning'
  | 'entangled'
  | 'mudded'
  | 'petrified'
  | 'stunned'
  | 'scorched'
  | 'conductive';

export type ReactionType =
  | 'wildfire'
  | 'overgrowth'
  | 'timber_shatter'
  | 'quench_explosion'
  | 'superheat_metal'
  | 'molten_smelt'
  | 'quagmire'
  | 'kiln_petrify'
  | 'bellows_flare'
  | 'electro_conduction'
  | 'sky_ignition'
  | 'steam_veil'
  | 'miasma_clear'
  | 'earth_plug'
  | 'wall_slam';

export type SquadCommand = 'combo' | 'focus' | 'follow';

export type ZoneId = 'camp' | 'chasm' | 'miasma_yard' | 'crucible';

export interface SkillSpec {
  slot: 1 | 2 | 3 | 4;
  category: SkillCategory;
  baseNameZh: string;
  evolvedNameZh: string;
  cooldown: number;
  range: number;
  radius: number;
  baseDamage: number;
  toughnessDamage: number;
  projectileSpeed: number;
  description: string;
  evolvedDesc: string;
}

export interface OffhandArtifactSpec {
  id: OffhandArtifactId;
  nameZh: string;
  element: ElementType;
  skillNameZh: string;
  cooldown: number;
  radius: number;
  range: number;
  damage: number;
  toughnessDamage: number;
  description: string;
}

export interface BaZiTierSpec {
  id: BaZiStrength;
  nameZh: string;
  shortTag: string;
  damageMult: number;
  fieldScale: number;
  buffMult: number;
  debuffMult: number;
  artifactEfficiency: number;
  overheatRisk: number;
  epiphanyWeights: Record<SkillCategory, number>;
}

export interface AbilityDefinition {
  id: ElementType;
  category: ElementCategory;
  keyLabel: string;
  nameZh: string;
  nameEn: string;
  cooldown: number;
  radius: number;
  range: number;
  projectileSpeed: number;
  baseDamage: number;
  color: number;
  cssColor: string;
  shortTag: string;
  description: string;
}

export interface SurfaceCell {
  gx: number;
  gz: number;
  isDeepChasm: boolean;
  isBlocked: boolean;
  surface: SurfaceType;
  surfaceTimer: number;
  cloud: CloudType;
  cloudTimer: number;
}

export interface ReactionEvent {
  explosionId: number;
  type: ReactionType;
  gx: number;
  gz: number;
  worldX: number;
  worldZ: number;
  damage: number;
  toughnessDamage: number;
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
  bodyTempC: number;
  ambientTempC: number;
  hunger: number;
  rawFruits: number;
  roastedFruits: number;
  timeOfDay: number;
  nearCampfire: boolean;
}

export interface ObjectiveItem {
  id: string;
  text: string;
  completed: boolean;
  active: boolean;
}

export interface ComboAssistPrompt {
  companionId: string;
  companionName: string;
  accentCss: string;
  element: ElementType;
  finisherNameZh: string;
  targetX: number;
  targetZ: number;
  reasonZh: string;
}

export interface GameStats {
  reactionsTriggered: number;
  quenchExplosions: number;
  wildfires: number;
  electroChains: number;
  kilnPetrifies: number;
  bellowsFlares: number;
  wallSlams: number;
  perfectDodges: number;
  guardBreaks: number;
  epiphaniesUnlocked: number;
  comboFinishersUsed: number;
  enemiesDefeated: number;
  companionsRecruited: number;
  fruitsRoasted: number;
  elapsedSeconds: number;
}

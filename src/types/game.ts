export type TimeOfDay = 'morning' | 'sunset' | 'night';
export type WeatherType = 'clear' | 'rain';
export type Rarity = 'common' | 'rare' | 'epic' | 'legendary';
export type FishBehavior = 'steady' | 'darting' | 'sinker' | 'floater' | 'chaotic';
export type LocationId =
  | 'lake'
  | 'river'
  | 'coral'
  | 'deepsea'
  | 'swamp'
  | 'fjord'
  | 'volcano';
export type ClothingSlot = 'hat' | 'top' | 'bottom' | 'shoes';
export type GameTab = 'fish' | 'encyclopedia' | 'shop' | 'wardrobe' | 'locations';
export type FishingPhase =
  | 'idle'
  | 'casting'
  | 'waiting'
  | 'bite'
  | 'minigame'
  | 'caught'
  | 'escaped';

export type CharacterGender = 'male' | 'female';

export interface CharacterAppearance {
  gender: CharacterGender;
  skinTone: string;
  hairStyle: number;
  hairColor: string;
}

export interface EquippedWardrobe {
  hat: string | null;
  top: string;
  bottom: string;
  shoes: string;
}

export interface ClothingItem {
  id: string;
  name: string;
  slot: ClothingSlot;
  price: number;
  description: string;
  requiredLevel?: number;
  requiredSpeciesCount?: number;
  starter?: boolean;
}

export type GearCategory = 'rod' | 'hook' | 'bait';

export interface GearItemStats {
  // Rod stats
  baseBarHeight?: number;
  barHeightPerLevel?: number;
  baseStability?: number;
  stabilityPerLevel?: number;
  // Hook stats
  baseFishCalm?: number;
  fishCalmPerLevel?: number;
  baseDecayReduction?: number;
  decayReductionPerLevel?: number;
  baseFillBoost?: number;
  fillBoostPerLevel?: number;
  // Bait stats
  baseRarityBonus?: number;
  rarityBonusPerLevel?: number;
  baseBiteSpeed?: number;
  biteSpeedPerLevel?: number;
}

export interface GearItemDefinition {
  id: string;
  category: GearCategory;
  name: string;
  description: string;
  tier: number; // 1..4
  buyPrice: number;
  maxLevel: number; // 5
  upgradeBasePrice: number;
  upgradePriceStep: number;
  starter?: boolean;
  color: string;
  accentColor: string;
  stats: GearItemStats;
}

export interface GearInventory {
  equipped: {
    rod: string;
    hook: string;
    bait: string;
  };
  /** Map of owned gear item ID -> upgrade level (1..maxLevel) */
  ownedLevels: Record<string, number>;
}

/** Legacy save shape kept for seamless localStorage migration */
export interface LegacyGearLevels {
  rod: number;
  reel: number;
  bait: number;
}

export interface FishSpecies {
  id: string;
  name: string;
  locationId: LocationId;
  rarity: Rarity;
  minSize: number;
  maxSize: number;
  baseGold: number;
  baseXp: number;
  behavior: FishBehavior;
  difficulty: number; // 0.25 (very easy) to 0.95 (legendary)
  timePreference: 'any' | TimeOfDay[];
  weatherPreference: 'any' | WeatherType;
  lore: string;
  hint: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    belly: string;
  };
  shape:
    | 'carp'
    | 'bass'
    | 'sunfish'
    | 'monster'
    | 'trout'
    | 'salmon'
    | 'catfish'
    | 'pike'
    | 'sturgeon'
    | 'clownfish'
    | 'puffer'
    | 'seahorse'
    | 'eel'
    | 'ray'
    | 'angler'
    | 'swordfish'
    | 'squid'
    | 'jellyfish'
    | 'leviathan'
    | 'frogfish'
    | 'ghostcat'
    | 'swampdragon'
    | 'cod'
    | 'herring'
    | 'iceray'
    | 'auroraleviathan'
    | 'phoenix';
}

export interface FishRecord {
  caughtCount: number;
  maxSize: number;
  firstCaughtAt: number;
}

export interface LocationInfo {
  id: LocationId;
  name: string;
  unlockLevel: number;
  difficultyMultiplier: number;
  difficultyLabel: string;
  subtitle: string;
  description: string;
  themeColor: string;
}

export interface CaughtFishResult {
  fish: FishSpecies;
  size: number;
  gold: number;
  xp: number;
  isNewDiscovery: boolean;
  isNewRecord: boolean;
  previousRecord?: number;
  leveledUpTo?: number;
}

export interface FloatingText {
  id: number;
  text: string;
  color: string;
  x: number; // 0..1 relative to canvas width
  y: number; // 0..1 relative to canvas height
  createdAt: number;
}

export interface SaveData {
  gold: number;
  xp: number;
  level: number;
  currentLocation: LocationId;
  appearance: CharacterAppearance;
  appearanceSet: boolean;
  ownedClothing: string[];
  equippedWardrobe: EquippedWardrobe;
  gearInventory: GearInventory;
  /** Optional legacy field retained only for migration typing */
  gear?: LegacyGearLevels;
  encyclopedia: Record<string, FishRecord>;
  totalCaught: number;
  muted: boolean;
}

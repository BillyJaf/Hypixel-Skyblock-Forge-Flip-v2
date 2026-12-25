import type { ForgeItem } from '../types/forge';
import {
  BEACON_I_INGREDIENT,
  BEACON_II_INGREDIENT,
  BEACON_III_INGREDIENT,
  BEACON_IV_INGREDIENT,
  BEJEWELED_HANDLE_INGREDIENT,
  BLUE_GOBLIN_EGG_INGREDIENT,
  CAGED_WISP_INGREDIENT,
  CHISEL_INGREDIENT,
  CLAW_FOSSIL_INGREDIENT,
  CLUBBED_FOSSIL_INGREDIENT,
  COIN_INGREDIENT,
  CORLEONITE_INGREDIENT,
  DIVAN_FRAGMENT_INGREDIENT,
  DIVANS_ALLOY_INGREDIENT,
  DRILL_MOTOR_INGREDIENT,
  ENCHANTED_COAL_BLOCK_INGREDIENT,
  ENCHANTED_COBBLESTONE_INGREDIENT,
  ENCHANTED_DIAMOND_BLOCK_INGREDIENT,
  ENCHANTED_EMERALD_BLOCK_INGREDIENT,
  ENCHANTED_EMERALD_INGREDIENT,
  ENCHANTED_ENDER_PEARL_INGREDIENT,
  ENCHANTED_GLACITE_INGREDIENT,
  ENCHANTED_GOLD_BLOCK_INGREDIENT,
  ENCHANTED_HARD_STONE_INGREDIENT,
  ENCHANTED_IRON_BLOCK_INGREDIENT,
  ENCHANTED_LAPIS_LAZULI_INGREDIENT,
  ENCHANTED_MITHRIL_INGREDIENT,
  ENCHANTED_REDSTONE_BLOCK_INGREDIENT,
  ENCHANTED_TITANIUM_INGREDIENT,
  ENCHANTED_TUNGSTEN_INGREDIENT,
  ENCHANTED_UMBER_INGREDIENT,
  EVERBURNING_FLAME_INGREDIENT,
  FINE_AMBER_GEMSTONE_INGREDIENT,
  FINE_AMETHYST_GEMSTONE_INGREDIENT,
  FINE_AQUAMARINE_GEMSTONE_INGREDIENT,
  FINE_CITRINE_GEMSTONE_INGREDIENT,
  FINE_JADE_GEMSTONE_INGREDIENT,
  FINE_ONYX_GEMSTONE_INGREDIENT,
  FINE_PERIDOT_GEMSTONE_INGREDIENT,
  FINE_RUBY_GEMSTONE_INGREDIENT,
  FINE_SAPPHIRE_GEMSTONE_INGREDIENT,
  FLAWLESS_AMBER_GEMSTONE_INGREDIENT,
  FLAWLESS_AMETHYST_GEMSTONE_INGREDIENT,
  FLAWLESS_AQUAMARINE_GEMSTONE_INGREDIENT,
  FLAWLESS_CITRINE_GEMSTONE_INGREDIENT,
  FLAWLESS_JADE_GEMSTONE_INGREDIENT,
  FLAWLESS_JASPER_GEMSTONE_INGREDIENT,
  FLAWLESS_ONYX_GEMSTONE_INGREDIENT,
  FLAWLESS_OPAL_GEMSTONE_INGREDIENT,
  FLAWLESS_PERIDOT_GEMSTONE_INGREDIENT,
  FLAWLESS_RUBY_GEMSTONE_INGREDIENT,
  FLAWLESS_SAPPHIRE_GEMSTONE_INGREDIENT,
  FLAWLESS_TOPAZ_GEMSTONE_INGREDIENT,
  FOOTPRINT_FOSSIL_INGREDIENT,
  FUEL_CANISTER_INGREDIENT,
  GEMSTONE_DRILL_LT522_INGREDIENT,
  GEMSTONE_FUEL_TANK_INGREDIENT,
  GEMSTONE_MIXTURE_INGREDIENT,
  GLACITE_AMALGAMATION_INGREDIENT,
  GLACITE_JEWEL_INGREDIENT,
  GLACITE_LANTERN_INGREDIENT,
  GLACITE_PLATED_CHISEL_INGREDIENT,
  GLOSSY_GEMSTONE_INGREDIENT,
  GOBLIN_EGG_INGREDIENT,
  GOBLIN_OMELETTE_INGREDIENT,
  GOLDEN_PLATE_INGREDIENT,
  GOLEMHEART_LANTERN_INGREDIENT,
  GREEN_GOBLIN_EGG_INGREDIENT,
  HELIX_FOSSIL_INGREDIENT,
  MAGMA_CORE_INGREDIENT,
  MATCH_STICKS_INGREDIENT,
  MITHRIL_BELT_INGREDIENT,
  MITHRIL_CLOAK_INGREDIENT,
  MITHRIL_DRILL_SXR226_INGREDIENT,
  MITHRIL_GAUNTLET_INGREDIENT,
  MITHRIL_INFUSED_FUEL_TANK_INGREDIENT,
  MITHRIL_INGREDIENT,
  MITHRIL_LANTERN_INGREDIENT,
  MITHRIL_NECKLACE_INGREDIENT,
  MITHRIL_PLATE_INGREDIENT,
  MITHRIL_PLATED_DRILL_ENGINE_INGREDIENT,
  PERFECT_OPAL_GEMSTONE_INGREDIENT,
  PERFECT_PLATE_INGREDIENT,
  PERFECT_SAPPHIRE_GEMSTONE_INGREDIENT,
  PERFECT_AMBER_GEMSTONE_INGREDIENT,
  PERFECT_RUBY_GEMSTONE_INGREDIENT,
  POWDER_OF_ONE_INGREDIENT,
  POWDER_OF_THE_FEW_INGREDIENT,
  PRECURSOR_APPARATUS_INGREDIENT,
  PLASMA_INGREDIENT,
  RED_GOBLIN_EGG_INGREDIENT,
  REFINED_DIAMOND_INGREDIENT,
  REFINED_MINERAL_INGREDIENT,
  REFINED_MITHRIL_INGREDIENT,
  REFINED_TITANIUM_INGREDIENT,
  REFINED_TUNGSTEN_INGREDIENT,
  REFINED_UMBER_INGREDIENT,
  REINFORCED_CHISEL_INGREDIENT,
  RUBY_DRILL_TX15_INGREDIENT,
  RUBY_POLISHED_DRILL_ENGINE_INGREDIENT,
  SAPPHIRE_POLISHED_DRILL_ENGINE_INGREDIENT,
  SHATTERED_LOCKET_INGREDIENT,
  SLUDGE_JUICE_INGREDIENT,
  SPINE_FOSSIL_INGREDIENT,
  STARFALL_INGREDIENT,
  TITANIUM_ARTIFACT_INGREDIENT,
  TITANIUM_DRILL_DRX355_INGREDIENT,
  TITANIUM_DRILL_DRX455_INGREDIENT,
  TITANIUM_DRILL_DRX555_INGREDIENT,
  TITANIUM_DRILL_DRX655_INGREDIENT,
  TITANIUM_INFUSED_FUEL_TANK_INGREDIENT,
  TITANIUM_INGREDIENT,
  TITANIUM_LANTERN_INGREDIENT,
  TITANIUM_PLATED_DRILL_ENGINE_INGREDIENT,
  TITANIUM_RING_INGREDIENT,
  TITANIUM_TALISMAN_INGREDIENT,
  TOPAZ_DRILL_KGR12_INGREDIENT,
  TREASURITE_INGREDIENT,
  TUNGSTEN_PLATE_INGREDIENT,
  TUSK_FOSSIL_INGREDIENT,
  UGLY_FOSSIL_INGREDIENT,
  UMBER_PLATE_INGREDIENT,
  WEBBED_FOSSIL_INGREDIENT,
  WORM_MEMBRANE_INGREDIENT,
  YELLOW_GOBLIN_EGG_INGREDIENT,
} from './ingredients';

const refinedDiamond: ForgeItem = {
  displayName: 'Refined Diamond',
  imageName: 'Refined_Diamond',
  apiName: 'REFINED_DIAMOND',
  whereToSell: 'bazaar',
  category: 'material',
  secondsToForge: 28800,
  ingredients: [
    {
      quantity: 2,
      item: ENCHANTED_DIAMOND_BLOCK_INGREDIENT,
    },
  ],
};

const refinedMithril: ForgeItem = {
  displayName: 'Refined Mithril',
  imageName: 'Refined_Mithril',
  apiName: 'REFINED_MITHRIL',
  whereToSell: 'bazaar',
  category: 'material',
  secondsToForge: 21600,
  ingredients: [
    {
      quantity: 160,
      item: ENCHANTED_MITHRIL_INGREDIENT,
    },
  ],
};

const refinedTitanium: ForgeItem = {
  displayName: 'Refined Titanium',
  imageName: 'Refined_Titanium',
  apiName: 'REFINED_TITANIUM',
  whereToSell: 'bazaar',
  category: 'material',
  secondsToForge: 43200,
  ingredients: [
    {
      quantity: 16,
      item: ENCHANTED_TITANIUM_INGREDIENT,
    },
  ],
};

const refinedTungsten: ForgeItem = {
  displayName: 'Refined Tungsten',
  imageName: 'Refined_Tungsten',
  apiName: 'REFINED_TUNGSTEN',
  whereToSell: 'bazaar',
  category: 'material',
  secondsToForge: 3600,
  ingredients: [
    {
      quantity: 160,
      item: ENCHANTED_TUNGSTEN_INGREDIENT,
    },
  ],
};

const refinedUmber: ForgeItem = {
  displayName: 'Refined Umber',
  imageName: 'Refined_Umber',
  apiName: 'REFINED_UMBER',
  whereToSell: 'bazaar',
  category: 'material',
  secondsToForge: 3600,
  ingredients: [
    {
      quantity: 160,
      item: ENCHANTED_UMBER_INGREDIENT,
    },
  ],
};

const fuelCanister: ForgeItem = {
  displayName: 'Fuel Canister',
  imageName: 'Fuel_Canister',
  apiName: 'FUEL_TANK',
  whereToSell: 'bazaar',
  category: 'material',
  secondsToForge: 36000,
  ingredients: [
    {
      quantity: 2,
      item: ENCHANTED_COAL_BLOCK_INGREDIENT,
    },
  ],
};

const bejeweledHandle: ForgeItem = {
  displayName: 'Bejeweled Handle',
  imageName: 'Bejeweled_Handle',
  apiName: 'BEJEWELED_HANDLE',
  whereToSell: 'bazaar',
  category: 'material',
  secondsToForge: 30,
  ingredients: [
    {
      quantity: 3,
      item: GLACITE_JEWEL_INGREDIENT,
    },
  ],
};

const drillMotor: ForgeItem = {
  displayName: 'Drill Motor',
  imageName: 'Drill_Motor',
  apiName: 'DRILL_ENGINE',
  whereToSell: 'bazaar',
  category: 'material',
  secondsToForge: 108000,
  ingredients: [
    {
      quantity: 1,
      item: ENCHANTED_IRON_BLOCK_INGREDIENT,
    },
    {
      quantity: 3,
      item: ENCHANTED_REDSTONE_BLOCK_INGREDIENT,
    },
    {
      quantity: 1,
      item: GOLDEN_PLATE_INGREDIENT,
    },
    {
      quantity: 10,
      item: TREASURITE_INGREDIENT,
    },
  ],
};

const goldenPlate: ForgeItem = {
  displayName: 'Golden Plate',
  imageName: 'Golden_Plate',
  apiName: 'GOLDEN_PLATE',
  whereToSell: 'bazaar',
  category: 'material',
  secondsToForge: 21600,
  ingredients: [
    {
      quantity: 2,
      item: ENCHANTED_GOLD_BLOCK_INGREDIENT,
    },
    {
      quantity: 5,
      item: GLACITE_JEWEL_INGREDIENT,
    },
    {
      quantity: 1,
      item: REFINED_DIAMOND_INGREDIENT,
    },
  ],
};

const mithrilPlate: ForgeItem = {
  displayName: 'Mithril Plate',
  imageName: 'Mithril_Plate',
  apiName: 'MITHRIL_PLATE',
  whereToSell: 'bazaar',
  category: 'material',
  secondsToForge: 64800,
  ingredients: [
    {
      quantity: 5,
      item: REFINED_MITHRIL_INGREDIENT,
    },
    {
      quantity: 1,
      item: GOLDEN_PLATE_INGREDIENT,
    },
    {
      quantity: 1,
      item: ENCHANTED_IRON_BLOCK_INGREDIENT,
    },
    {
      quantity: 1,
      item: REFINED_TITANIUM_INGREDIENT,
    },
  ],
};

const tungstenPlate: ForgeItem = {
  displayName: 'Tungsten Plate',
  imageName: 'Tungsten_Plate',
  apiName: 'TUNGSTEN_PLATE',
  whereToSell: 'bazaar',
  category: 'material',
  secondsToForge: 10800,
  ingredients: [
    {
      quantity: 4,
      item: REFINED_TUNGSTEN_INGREDIENT,
    },
    {
      quantity: 1,
      item: GLACITE_AMALGAMATION_INGREDIENT,
    },
  ],
};

const umberPlate: ForgeItem = {
  displayName: 'Umber Plate',
  imageName: 'Umber_Plate',
  apiName: 'UMBER_PLATE',
  whereToSell: 'bazaar',
  category: 'material',
  secondsToForge: 10800,
  ingredients: [
    {
      quantity: 4,
      item: REFINED_UMBER_INGREDIENT,
    },
    {
      quantity: 1,
      item: GLACITE_AMALGAMATION_INGREDIENT,
    },
  ],
};

const gemstoneMixture: ForgeItem = {
  displayName: 'Gemstone Mixture',
  imageName: 'Gemstone_Mixture',
  apiName: 'GEMSTONE_MIXTURE',
  whereToSell: 'bazaar',
  category: 'material',
  secondsToForge: 14400,
  ingredients: [
    {
      quantity: 4,
      item: FINE_JADE_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 4,
      item: FINE_AMBER_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 4,
      item: FINE_AMETHYST_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 4,
      item: FINE_SAPPHIRE_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 320,
      item: SLUDGE_JUICE_INGREDIENT,
    },
  ],
};

const glaciteAmalgamation: ForgeItem = {
  displayName: 'Glacite Amalgamation',
  imageName: 'Glacite_Amalgamation',
  apiName: 'GLACITE_AMALGAMATION',
  whereToSell: 'bazaar',
  category: 'material',
  secondsToForge: 14400,
  ingredients: [
    {
      quantity: 4,
      item: FINE_ONYX_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 4,
      item: FINE_AQUAMARINE_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 4,
      item: FINE_CITRINE_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 4,
      item: FINE_PERIDOT_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 256,
      item: ENCHANTED_GLACITE_INGREDIENT,
    },
  ],
};

const perfectJasperGemstone: ForgeItem = {
  displayName: 'Perfect Jasper Gemstone',
  imageName: 'Perfect_Jasper_Gemstone',
  apiName: 'PERFECT_JASPER_GEM',
  whereToSell: 'bazaar',
  category: 'gemstone',
  secondsToForge: 72000,
  ingredients: [
    {
      quantity: 5,
      item: FLAWLESS_JASPER_GEMSTONE_INGREDIENT,
    },
  ],
};

const perfectRubyGemstone: ForgeItem = {
  displayName: 'Perfect Ruby Gemstone',
  imageName: 'Perfect_Ruby_Gemstone',
  apiName: 'PERFECT_RUBY_GEM',
  whereToSell: 'bazaar',
  category: 'gemstone',
  secondsToForge: 72000,
  ingredients: [
    {
      quantity: 5,
      item: FLAWLESS_RUBY_GEMSTONE_INGREDIENT,
    },
  ],
};

const perfectJadeGemstone: ForgeItem = {
  displayName: 'Perfect Jade Gemstone',
  imageName: 'Perfect_Jade_Gemstone',
  apiName: 'PERFECT_JADE_GEM',
  whereToSell: 'bazaar',
  category: 'gemstone',
  secondsToForge: 72000,
  ingredients: [
    {
      quantity: 5,
      item: FLAWLESS_JADE_GEMSTONE_INGREDIENT,
    },
  ],
};

const perfectSapphireGemstone: ForgeItem = {
  displayName: 'Perfect Sapphire Gemstone',
  imageName: 'Perfect_Sapphire_Gemstone',
  apiName: 'PERFECT_SAPPHIRE_GEM',
  whereToSell: 'bazaar',
  category: 'gemstone',
  secondsToForge: 72000,
  ingredients: [
    {
      quantity: 5,
      item: FLAWLESS_SAPPHIRE_GEMSTONE_INGREDIENT,
    },
  ],
};

const perfectAmberGemstone: ForgeItem = {
  displayName: 'Perfect Amber Gemstone',
  imageName: 'Perfect_Amber_Gemstone',
  apiName: 'PERFECT_AMBER_GEM',
  whereToSell: 'bazaar',
  category: 'gemstone',
  secondsToForge: 72000,
  ingredients: [
    {
      quantity: 5,
      item: FLAWLESS_AMBER_GEMSTONE_INGREDIENT,
    },
  ],
};

const perfectTopazGemstone: ForgeItem = {
  displayName: 'Perfect Topaz Gemstone',
  imageName: 'Perfect_Topaz_Gemstone',
  apiName: 'PERFECT_TOPAZ_GEM',
  whereToSell: 'bazaar',
  category: 'gemstone',
  secondsToForge: 72000,
  ingredients: [
    {
      quantity: 5,
      item: FLAWLESS_TOPAZ_GEMSTONE_INGREDIENT,
    },
  ],
};

const perfectAmethystGemstone: ForgeItem = {
  displayName: 'Perfect Amethyst Gemstone',
  imageName: 'Perfect_Amethyst_Gemstone',
  apiName: 'PERFECT_AMETHYST_GEM',
  whereToSell: 'bazaar',
  category: 'gemstone',
  secondsToForge: 72000,
  ingredients: [
    {
      quantity: 5,
      item: FLAWLESS_AMETHYST_GEMSTONE_INGREDIENT,
    },
  ],
};

const perfectOpalGemstone: ForgeItem = {
  displayName: 'Perfect Opal Gemstone',
  imageName: 'Perfect_Opal_Gemstone',
  apiName: 'PERFECT_OPAL_GEM',
  whereToSell: 'bazaar',
  category: 'gemstone',
  secondsToForge: 72000,
  ingredients: [
    {
      quantity: 5,
      item: FLAWLESS_OPAL_GEMSTONE_INGREDIENT,
    },
  ],
};

const perfectOnyxGemstone: ForgeItem = {
  displayName: 'Perfect Onyx Gemstone',
  imageName: 'Perfect_Onyx_Gemstone',
  apiName: 'PERFECT_ONYX_GEM',
  whereToSell: 'bazaar',
  category: 'gemstone',
  secondsToForge: 72000,
  ingredients: [
    {
      quantity: 5,
      item: FLAWLESS_ONYX_GEMSTONE_INGREDIENT,
    },
  ],
};

const perfectCitrineGemstone: ForgeItem = {
  displayName: 'Perfect Citrine Gemstone',
  imageName: 'Perfect_Citrine_Gemstone',
  apiName: 'PERFECT_CITRINE_GEM',
  whereToSell: 'bazaar',
  category: 'gemstone',
  secondsToForge: 72000,
  ingredients: [
    {
      quantity: 5,
      item: FLAWLESS_CITRINE_GEMSTONE_INGREDIENT,
    },
  ],
};

const perfectAquamarineGemstone: ForgeItem = {
  displayName: 'Perfect Aquamarine Gemstone',
  imageName: 'Perfect_Aquamarine_Gemstone',
  apiName: 'PERFECT_AQUAMARINE_GEM',
  whereToSell: 'bazaar',
  category: 'gemstone',
  secondsToForge: 72000,
  ingredients: [
    {
      quantity: 5,
      item: FLAWLESS_AQUAMARINE_GEMSTONE_INGREDIENT,
    },
  ],
};

const perfectPeridotGemstone: ForgeItem = {
  displayName: 'Perfect Peridot Gemstone',
  imageName: 'Perfect_Peridot_Gemstone',
  apiName: 'PERFECT_PERIDOT_GEM',
  whereToSell: 'bazaar',
  category: 'gemstone',
  secondsToForge: 72000,
  ingredients: [
    {
      quantity: 5,
      item: FLAWLESS_PERIDOT_GEMSTONE_INGREDIENT,
    },
  ],
};

const perfectPlate: ForgeItem = {
  displayName: 'Perfect Plate',
  imageName: 'Perfect_Plate',
  apiName: 'PERFECT_PLATE',
  whereToSell: 'bazaar',
  category: 'material',
  secondsToForge: 1800,
  ingredients: [
    {
      quantity: 1,
      item: UMBER_PLATE_INGREDIENT,
    },
    {
      quantity: 1,
      item: TUNGSTEN_PLATE_INGREDIENT,
    },
    {
      quantity: 1,
      item: MITHRIL_PLATE_INGREDIENT,
    },
  ],
};

const beaconII: ForgeItem = {
  displayName: 'Beacon II',
  imageName: 'Enchanted_Beacon',
  apiName: 'Beacon II',
  whereToSell: 'auction',
  category: 'other',
  secondsToForge: 72000,
  ingredients: [
    {
      quantity: 1,
      item: BEACON_I_INGREDIENT,
    },
    {
      quantity: 5,
      item: REFINED_MITHRIL_INGREDIENT,
    },
  ],
};

const titaniumTalisman: ForgeItem = {
  displayName: 'Titanium Talisman',
  imageName: 'Titanium_Talisman',
  apiName: 'Titanium Talisman',
  whereToSell: 'auction',
  category: 'accessory',
  secondsToForge: 50400,
  ingredients: [
    {
      quantity: 2,
      item: REFINED_TITANIUM_INGREDIENT,
    },
  ],
};

const diamonite: ForgeItem = {
  displayName: 'Diamonite',
  imageName: 'Diamonite',
  apiName: 'DIAMONITE',
  whereToSell: 'bazaar',
  category: 'reforge',
  secondsToForge: 21600,
  ingredients: [
    {
      quantity: 3,
      item: REFINED_DIAMOND_INGREDIENT,
    },
  ],
};

const pocketIceberg: ForgeItem = {
  displayName: 'Pocket Iceberg',
  imageName: 'Pocket_Iceberg',
  apiName: 'POCKET_ICEBERG',
  whereToSell: 'bazaar',
  category: 'reforge',
  secondsToForge: 21600,
  ingredients: [
    {
      quantity: 5,
      item: GLACITE_JEWEL_INGREDIENT,
    },
  ],
};

const powerCrystal: ForgeItem = {
  displayName: 'Power Crystal',
  imageName: 'Enchanted_Nether_Star',
  apiName: 'POWER_CRYSTAL',
  whereToSell: 'bazaar',
  category: 'material',
  secondsToForge: 7200,
  ingredients: [
    {
      quantity: 256,
      item: STARFALL_INGREDIENT,
    },
  ],
};

const bejeweledCollar: ForgeItem = {
  displayName: 'Bejeweled Collar',
  imageName: 'Bejeweled_Collar',
  apiName: 'Bejeweled Collar',
  whereToSell: 'auction',
  category: 'other',
  secondsToForge: 7200,
  ingredients: [
    {
      quantity: 1,
      item: BEJEWELED_HANDLE_INGREDIENT,
    },
    {
      quantity: 4,
      item: REFINED_MITHRIL_INGREDIENT,
    },
  ],
};

const mithrilGauntlet: ForgeItem = {
  displayName: 'Mithril Gauntlet',
  imageName: 'Mithril_Gauntlet',
  apiName: 'Mithril Gauntlet',
  whereToSell: 'auction',
  category: 'equipment',
  secondsToForge: 3600,
  ingredients: [
    {
      quantity: 3,
      item: ENCHANTED_MITHRIL_INGREDIENT,
    },
  ],
};

const mithrilBelt: ForgeItem = {
  displayName: 'Mithril Belt',
  imageName: 'Mithril_Belt',
  apiName: 'Mithril Belt',
  whereToSell: 'auction',
  category: 'equipment',
  secondsToForge: 3600,
  ingredients: [
    {
      quantity: 3,
      item: ENCHANTED_MITHRIL_INGREDIENT,
    },
  ],
};

const mithrilCloak: ForgeItem = {
  displayName: 'Mithril Cloak',
  imageName: 'Mithril_Cloak',
  apiName: 'Mithril Cloak',
  whereToSell: 'auction',
  category: 'equipment',
  secondsToForge: 3600,
  ingredients: [
    {
      quantity: 3,
      item: ENCHANTED_MITHRIL_INGREDIENT,
    },
  ],
};

const mithrilNecklace: ForgeItem = {
  displayName: 'Mithril Necklace',
  imageName: 'Mithril_Necklace',
  apiName: 'Mithril Necklace',
  whereToSell: 'auction',
  category: 'equipment',
  secondsToForge: 3600,
  ingredients: [
    {
      quantity: 3,
      item: ENCHANTED_MITHRIL_INGREDIENT,
    },
  ],
};

const tungstenKey: ForgeItem = {
  displayName: 'Tungsten Key',
  imageName: 'Tungsten_Key',
  apiName: 'TUNGSTEN_KEY',
  whereToSell: 'bazaar',
  category: 'material',
  secondsToForge: 30,
  ingredients: [
    {
      quantity: 1,
      item: BEJEWELED_HANDLE_INGREDIENT,
    },
    {
      quantity: 192,
      item: ENCHANTED_TUNGSTEN_INGREDIENT,
    },
  ],
};

const umberKey: ForgeItem = {
  displayName: 'Umber Key',
  imageName: 'Umber_Key',
  apiName: 'UMBER_KEY',
  whereToSell: 'bazaar',
  category: 'material',
  secondsToForge: 30,
  ingredients: [
    {
      quantity: 1,
      item: BEJEWELED_HANDLE_INGREDIENT,
    },
    {
      quantity: 192,
      item: ENCHANTED_UMBER_INGREDIENT,
    },
  ],
};

const frigidHusk: ForgeItem = {
  displayName: 'Frigid Husk',
  imageName: 'Frigid_Husk',
  apiName: 'FRIGID_HUSK',
  whereToSell: 'bazaar',
  category: 'reforge',
  secondsToForge: 21600,
  ingredients: [
    {
      quantity: 4,
      item: GLACITE_AMALGAMATION_INGREDIENT,
    },
    {
      quantity: 1,
      item: FLAWLESS_ONYX_GEMSTONE_INGREDIENT,
    },
  ],
};

const mithrilDrillSXR226: ForgeItem = {
  displayName: 'Mithril Drill SX-R226',
  imageName: 'Mithril_Drill_SX-R226',
  apiName: 'Mithril Drill SX-R226',
  whereToSell: 'auction',
  category: 'tool',
  secondsToForge: 14400,
  ingredients: [
    {
      quantity: 1,
      item: DRILL_MOTOR_INGREDIENT,
    },
    {
      quantity: 3,
      item: REFINED_MITHRIL_INGREDIENT,
    },
    {
      quantity: 1,
      item: FUEL_CANISTER_INGREDIENT,
    },
  ],
};

const mithrilInfusedFuelTank: ForgeItem = {
  displayName: 'Mithril-Infused Fuel Tank',
  imageName: 'Mithril-Infused_Fuel_Tank',
  apiName: 'Mithril-Infused Fuel Tank',
  whereToSell: 'auction',
  category: 'drillPart',
  secondsToForge: 86400,
  ingredients: [
    {
      quantity: 5,
      item: REFINED_DIAMOND_INGREDIENT,
    },
    {
      quantity: 10,
      item: REFINED_MITHRIL_INGREDIENT,
    },
    {
      quantity: 5,
      item: FUEL_CANISTER_INGREDIENT,
    },
  ],
};

const mithrilPlatedDrillEngine: ForgeItem = {
  displayName: 'Mithril-Plated Drill Engine',
  imageName: 'Mithril-Plated_Drill_Engine',
  apiName: 'Mithril-Plated Drill Engine',
  whereToSell: 'auction',
  category: 'drillPart',
  secondsToForge: 86400,
  ingredients: [
    {
      quantity: 1,
      item: MITHRIL_PLATE_INGREDIENT,
    },
    {
      quantity: 2,
      item: DRILL_MOTOR_INGREDIENT,
    },
  ],
};

const beaconIII: ForgeItem = {
  displayName: 'Beacon III',
  imageName: 'Enchanted_Beacon',
  apiName: 'Beacon III',
  whereToSell: 'auction',
  category: 'other',
  secondsToForge: 108000,
  ingredients: [
    {
      quantity: 1,
      item: BEACON_II_INGREDIENT,
    },
    {
      quantity: 10,
      item: REFINED_MITHRIL_INGREDIENT,
    },
  ],
};

const titaniumRing: ForgeItem = {
  displayName: 'Titanium Ring',
  imageName: 'Titanium_Ring',
  apiName: 'Titanium Ring',
  whereToSell: 'auction',
  category: 'accessory',
  secondsToForge: 72000,
  ingredients: [
    {
      quantity: 6,
      item: REFINED_TITANIUM_INGREDIENT,
    },
    {
      quantity: 1,
      item: TITANIUM_TALISMAN_INGREDIENT,
    },
  ],
};

const pureMithril: ForgeItem = {
  displayName: 'Pure Mithril',
  imageName: 'Pure_Mithril',
  apiName: 'PURE_MITHRIL',
  whereToSell: 'bazaar',
  category: 'reforge',
  secondsToForge: 21600,
  ingredients: [
    {
      quantity: 2,
      item: REFINED_MITHRIL_INGREDIENT,
    },
  ],
};

const titaniumTesseract: ForgeItem = {
  displayName: 'Titanium Tesseract',
  imageName: 'Titanium_Tesseract',
  apiName: 'TITANIUM_TESSERACT',
  whereToSell: 'bazaar',
  category: 'reforge',
  secondsToForge: 21600,
  ingredients: [
    {
      quantity: 1,
      item: REFINED_TITANIUM_INGREDIENT,
    },
    {
      quantity: 16,
      item: ENCHANTED_LAPIS_LAZULI_INGREDIENT,
    },
  ],
};

const dwarvenGeode: ForgeItem = {
  displayName: 'Dwarven Geode',
  imageName: 'Dwarven_Geode',
  apiName: 'ROCK_GEMSTONE',
  whereToSell: 'bazaar',
  category: 'reforge',
  secondsToForge: 21600,
  ingredients: [
    {
      quantity: 128,
      item: ENCHANTED_COBBLESTONE_INGREDIENT,
    },
    {
      quantity: 64,
      item: TREASURITE_INGREDIENT,
    },
  ],
};

const petrifiedStarfall: ForgeItem = {
  displayName: 'Petrified Starfall',
  imageName: 'Petrified_Starfall',
  apiName: 'PETRIFIED_STARFALL',
  whereToSell: 'bazaar',
  category: 'reforge',
  secondsToForge: 21600,
  ingredients: [
    {
      quantity: 512,
      item: STARFALL_INGREDIENT,
    },
  ],
};

const pestoGoblinOmelette: ForgeItem = {
  displayName: 'Pesto Goblin Omelette',
  imageName: 'Pesto_Goblin_Omelette',
  apiName: 'Pesto Goblin Omelette',
  whereToSell: 'auction',
  category: 'drillPart',
  secondsToForge: 64800,
  ingredients: [
    {
      quantity: 96,
      item: GREEN_GOBLIN_EGG_INGREDIENT,
    },
    {
      quantity: 1,
      item: FLAWLESS_JADE_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 1,
      item: GOBLIN_OMELETTE_INGREDIENT,
    },
  ],
};

const ammonite: ForgeItem = {
  displayName: 'Ammonite Pet',
  imageName: 'Ammonite_Pet',
  apiName: 'Ammonite Pet',
  whereToSell: 'auction',
  category: 'pet',
  secondsToForge: 259200,
  ingredients: [
    {
      quantity: 1,
      item: HELIX_FOSSIL_INGREDIENT,
    },
    {
      quantity: 300000,
      item: COIN_INGREDIENT,
    },
  ],
};

const rubyDrillTX15: ForgeItem = {
  displayName: 'Ruby Drill TX-15',
  imageName: 'Ruby_Drill_TX-15',
  apiName: 'Ruby Drill TX-15',
  whereToSell: 'auction',
  category: 'tool',
  secondsToForge: 14400,
  ingredients: [
    {
      quantity: 1,
      item: DRILL_MOTOR_INGREDIENT,
    },
    {
      quantity: 1,
      item: FUEL_CANISTER_INGREDIENT,
    },
    {
      quantity: 6,
      item: FINE_RUBY_GEMSTONE_INGREDIENT,
    },
  ],
};

const titaniumGauntlet: ForgeItem = {
  displayName: 'Titanium Gauntlet',
  imageName: 'Titanium_Gauntlet',
  apiName: 'Titanium Gauntlet',
  whereToSell: 'auction',
  category: 'equipment',
  secondsToForge: 16200,
  ingredients: [
    {
      quantity: 16,
      item: REFINED_MINERAL_INGREDIENT,
    },
    {
      quantity: 1,
      item: REFINED_TITANIUM_INGREDIENT,
    },
    {
      quantity: 1,
      item: MITHRIL_GAUNTLET_INGREDIENT,
    },
  ],
};

const titaniumBelt: ForgeItem = {
  displayName: 'Titanium Belt',
  imageName: 'Titanium_Belt',
  apiName: 'Titanium Belt',
  whereToSell: 'auction',
  category: 'equipment',
  secondsToForge: 16200,
  ingredients: [
    {
      quantity: 16,
      item: REFINED_MINERAL_INGREDIENT,
    },
    {
      quantity: 1,
      item: REFINED_TITANIUM_INGREDIENT,
    },
    {
      quantity: 1,
      item: MITHRIL_BELT_INGREDIENT,
    },
  ],
};

const titaniumCloak: ForgeItem = {
  displayName: 'Titanium Cloak',
  imageName: 'Titanium_Cloak',
  apiName: 'Titanium Cloak',
  whereToSell: 'auction',
  category: 'equipment',
  secondsToForge: 16200,
  ingredients: [
    {
      quantity: 16,
      item: REFINED_MINERAL_INGREDIENT,
    },
    {
      quantity: 1,
      item: REFINED_TITANIUM_INGREDIENT,
    },
    {
      quantity: 1,
      item: MITHRIL_CLOAK_INGREDIENT,
    },
  ],
};

const titaniumNecklace: ForgeItem = {
  displayName: 'Titanium Necklace',
  imageName: 'Titanium_Necklace',
  apiName: 'Titanium Necklace',
  whereToSell: 'auction',
  category: 'equipment',
  secondsToForge: 16200,
  ingredients: [
    {
      quantity: 16,
      item: REFINED_MINERAL_INGREDIENT,
    },
    {
      quantity: 1,
      item: REFINED_TITANIUM_INGREDIENT,
    },
    {
      quantity: 1,
      item: MITHRIL_NECKLACE_INGREDIENT,
    },
  ],
};

const mole: ForgeItem = {
  displayName: 'Mole Pet',
  imageName: 'Mole_Pet',
  apiName: 'Mole Pet',
  whereToSell: 'auction',
  category: 'pet',
  secondsToForge: 259200,
  ingredients: [
    {
      quantity: 1,
      item: CLAW_FOSSIL_INGREDIENT,
    },
    {
      quantity: 300000,
      item: COIN_INGREDIENT,
    },
  ],
};

const mithrilDrillSXR326: ForgeItem = {
  displayName: 'Mithril Drill SX-R326',
  imageName: 'Mithril_Drill_SX-R326',
  apiName: 'Mithril Drill SX-R326',
  whereToSell: 'auction',
  category: 'tool',
  secondsToForge: 30,
  ingredients: [
    {
      quantity: 1,
      item: MITHRIL_DRILL_SXR226_INGREDIENT,
    },
    {
      quantity: 1,
      item: GOLDEN_PLATE_INGREDIENT,
    },
    {
      quantity: 1,
      item: MITHRIL_PLATE_INGREDIENT,
    },
  ],
};

const titaniumPlatedDrillEngine: ForgeItem = {
  displayName: 'Titanium-Plated Drill Engine',
  imageName: 'Titanium-Plated_Drill_Engine',
  apiName: 'Titanium-Plated Drill Engine',
  whereToSell: 'auction',
  category: 'drillPart',
  secondsToForge: 30,
  ingredients: [
    {
      quantity: 1,
      item: MITHRIL_PLATED_DRILL_ENGINE_INGREDIENT,
    },
    {
      quantity: 8,
      item: REFINED_TITANIUM_INGREDIENT,
    },
    {
      quantity: 2,
      item: DRILL_MOTOR_INGREDIENT,
    },
  ],
};

const goblinOmelette: ForgeItem = {
  displayName: 'Goblin Omelette',
  imageName: 'Goblin_Omelette',
  apiName: 'Goblin Omelette',
  whereToSell: 'auction',
  category: 'drillPart',
  secondsToForge: 64800,
  ingredients: [
    {
      quantity: 96,
      item: GOBLIN_EGG_INGREDIENT,
    },
  ],
};

const beaconIV: ForgeItem = {
  displayName: 'Beacon IV',
  imageName: 'Enchanted_Beacon',
  apiName: 'Beacon IV',
  whereToSell: 'auction',
  category: 'other',
  secondsToForge: 144000,
  ingredients: [
    {
      quantity: 1,
      item: BEACON_III_INGREDIENT,
    },
    {
      quantity: 20,
      item: REFINED_MITHRIL_INGREDIENT,
    },
    {
      quantity: 1,
      item: PLASMA_INGREDIENT,
    },
  ],
};

const titaniumArtifact: ForgeItem = {
  displayName: 'Titanium Artifact',
  imageName: 'Titanium_Artifact',
  apiName: 'Titanium Artifact',
  whereToSell: 'auction',
  category: 'accessory',
  secondsToForge: 129600,
  ingredients: [
    {
      quantity: 12,
      item: REFINED_TITANIUM_INGREDIENT,
    },
    {
      quantity: 1,
      item: TITANIUM_RING_INGREDIENT,
    },
  ],
};

const scorchedTopaz: ForgeItem = {
  displayName: 'Scorched Topaz',
  imageName: 'Scorched_Topaz',
  apiName: 'HOT_STUFF',
  whereToSell: 'bazaar',
  category: 'reforge',
  secondsToForge: 21600,
  ingredients: [
    {
      quantity: 128,
      item: ENCHANTED_HARD_STONE_INGREDIENT,
    },
    {
      quantity: 1,
      item: FLAWLESS_TOPAZ_GEMSTONE_INGREDIENT,
    },
  ],
};

const sunnySideGoblinOmelette: ForgeItem = {
  displayName: 'Sunny Side Goblin Omelette',
  imageName: 'Sunny_Side_Goblin_Omelette',
  apiName: 'Sunny Side Goblin Omelette',
  whereToSell: 'auction',
  category: 'drillPart',
  secondsToForge: 64800,
  ingredients: [
    {
      quantity: 96,
      item: YELLOW_GOBLIN_EGG_INGREDIENT,
    },
    {
      quantity: 1,
      item: FLAWLESS_TOPAZ_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 1,
      item: GOBLIN_OMELETTE_INGREDIENT,
    },
  ],
};

const gemstoneDrillLT522: ForgeItem = {
  displayName: 'Gemstone Drill LT-522',
  imageName: 'Gemstone_Drill_LT-522',
  apiName: 'Gemstone Drill LT-522',
  whereToSell: 'auction',
  category: 'tool',
  secondsToForge: 30,
  ingredients: [
    {
      quantity: 1,
      item: RUBY_DRILL_TX15_INGREDIENT,
    },
    {
      quantity: 3,
      item: GEMSTONE_MIXTURE_INGREDIENT,
    },
  ],
};

const gleamingCrystal: ForgeItem = {
  displayName: 'Gleaming Crystal',
  imageName: 'Gleaming_Crystal',
  apiName: 'GLEAMING_CRYSTAL',
  whereToSell: 'bazaar',
  category: 'reforge',
  secondsToForge: 21600,
  ingredients: [
    {
      quantity: 32,
      item: GLOSSY_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 1,
      item: REFINED_MITHRIL_INGREDIENT,
    },
    {
      quantity: 2,
      item: REFINED_DIAMOND_INGREDIENT,
    },
  ],
};

const titaniumDrillDRX355: ForgeItem = {
  displayName: 'Titanium Drill DR-X355',
  imageName: 'Titanium_Drill_DR-X355',
  apiName: 'Titanium Drill DR-X355',
  whereToSell: 'auction',
  category: 'tool',
  secondsToForge: 14400,
  ingredients: [
    {
      quantity: 1,
      item: DRILL_MOTOR_INGREDIENT,
    },
    {
      quantity: 1,
      item: FUEL_CANISTER_INGREDIENT,
    },
    {
      quantity: 6,
      item: GOLDEN_PLATE_INGREDIENT,
    },
    {
      quantity: 8,
      item: REFINED_TITANIUM_INGREDIENT,
    },
    {
      quantity: 8,
      item: REFINED_MITHRIL_INGREDIENT,
    },
  ],
};

const titaniumDrillDRX455: ForgeItem = {
  displayName: 'Titanium Drill DR-X455',
  imageName: 'Titanium_Drill_DR-X455',
  apiName: 'Titanium Drill DR-X455',
  whereToSell: 'auction',
  category: 'tool',
  secondsToForge: 30,
  ingredients: [
    {
      quantity: 1,
      item: TITANIUM_DRILL_DRX355_INGREDIENT,
    },
    {
      quantity: 10,
      item: REFINED_DIAMOND_INGREDIENT,
    },
    {
      quantity: 12,
      item: REFINED_TITANIUM_INGREDIENT,
    },
    {
      quantity: 5,
      item: MITHRIL_PLATE_INGREDIENT,
    },
  ],
};

const titaniumDrillDRX555: ForgeItem = {
  displayName: 'Titanium Drill DR-X555',
  imageName: 'Titanium_Drill_DR-X555',
  apiName: 'Titanium Drill DR-X555',
  whereToSell: 'auction',
  category: 'tool',
  secondsToForge: 30,
  ingredients: [
    {
      quantity: 1,
      item: TITANIUM_DRILL_DRX455_INGREDIENT,
    },
    {
      quantity: 20,
      item: REFINED_DIAMOND_INGREDIENT,
    },
    {
      quantity: 16,
      item: REFINED_TITANIUM_INGREDIENT,
    },
    {
      quantity: 2,
      item: ENCHANTED_IRON_BLOCK_INGREDIENT,
    },
    {
      quantity: 10,
      item: MITHRIL_PLATE_INGREDIENT,
    },
    {
      quantity: 20,
      item: PLASMA_INGREDIENT,
    },
  ],
};

const titaniumInfusedFuelTank: ForgeItem = {
  displayName: 'Titanium-Infused Fuel Tank',
  imageName: 'Titanium-Infused_Fuel_Tank',
  apiName: 'Titanium-Infused Fuel Tank',
  whereToSell: 'auction',
  category: 'drillPart',
  secondsToForge: 30,
  ingredients: [
    {
      quantity: 1,
      item: MITHRIL_INFUSED_FUEL_TANK_INGREDIENT,
    },
    {
      quantity: 10,
      item: REFINED_TITANIUM_INGREDIENT,
    },
    {
      quantity: 5,
      item: REFINED_DIAMOND_INGREDIENT,
    },
    {
      quantity: 5,
      item: FUEL_CANISTER_INGREDIENT,
    },
  ],
};

const beaconV: ForgeItem = {
  displayName: 'Beacon V',
  imageName: 'Enchanted_Beacon',
  apiName: 'Beacon V',
  whereToSell: 'auction',
  category: 'other',
  secondsToForge: 180000,
  ingredients: [
    {
      quantity: 1,
      item: BEACON_IV_INGREDIENT,
    },
    {
      quantity: 40,
      item: REFINED_MITHRIL_INGREDIENT,
    },
    {
      quantity: 5,
      item: PLASMA_INGREDIENT,
    },
  ],
};

const titaniumRelic: ForgeItem = {
  displayName: 'Titanium Relic',
  imageName: 'Titanium_Relic',
  apiName: 'Titanium Relic',
  whereToSell: 'auction',
  category: 'accessory',
  secondsToForge: 259200,
  ingredients: [
    {
      quantity: 1,
      item: TITANIUM_ARTIFACT_INGREDIENT,
    },
    {
      quantity: 20,
      item: REFINED_TITANIUM_INGREDIENT,
    },
  ],
};

const spicyGoblinOmelette: ForgeItem = {
  displayName: 'Spicy Goblin Omelette',
  imageName: 'Spicy_Goblin_Omelette',
  apiName: 'Spicy Goblin Omelette',
  whereToSell: 'auction',
  category: 'drillPart',
  secondsToForge: 64800,
  ingredients: [
    {
      quantity: 96,
      item: RED_GOBLIN_EGG_INGREDIENT,
    },
    {
      quantity: 1,
      item: FLAWLESS_RUBY_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 1,
      item: GOBLIN_OMELETTE_INGREDIENT,
    },
  ],
};

const gemstoneChamber: ForgeItem = {
  displayName: 'Gemstone Chamber',
  imageName: 'Gemstone_Chamber',
  apiName: 'Gemstone Chamber',
  whereToSell: 'auction',
  category: 'other',
  secondsToForge: 14400,
  ingredients: [
    {
      quantity: 100,
      item: WORM_MEMBRANE_INGREDIENT,
    },
    {
      quantity: 1,
      item: GEMSTONE_MIXTURE_INGREDIENT,
    },
    {
      quantity: 25000,
      item: COIN_INGREDIENT,
    },
  ],
};

const topazDrillKGR12: ForgeItem = {
  displayName: 'Topaz Drill KGR-12',
  imageName: 'Topaz_Drill_KGR-12',
  apiName: 'Topaz Drill KGR-12',
  whereToSell: 'auction',
  category: 'tool',
  secondsToForge: 30,
  ingredients: [
    {
      quantity: 1,
      item: GEMSTONE_DRILL_LT522_INGREDIENT,
    },
    {
      quantity: 1,
      item: FLAWLESS_TOPAZ_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 3,
      item: GEMSTONE_MIXTURE_INGREDIENT,
    },
    {
      quantity: 8,
      item: MAGMA_CORE_INGREDIENT,
    },
  ],
};

const rubyPolishedDrillEngine: ForgeItem = {
  displayName: 'Ruby-Polished Drill Engine',
  imageName: 'Ruby-Polished_Drill_Engine',
  apiName: 'Ruby-Polished Drill Engine',
  whereToSell: 'auction',
  category: 'drillPart',
  secondsToForge: 30,
  ingredients: [
    {
      quantity: 1,
      item: TITANIUM_PLATED_DRILL_ENGINE_INGREDIENT,
    },
    {
      quantity: 1,
      item: PERFECT_RUBY_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 4,
      item: PRECURSOR_APPARATUS_INGREDIENT,
    },
    {
      quantity: 5,
      item: DRILL_MOTOR_INGREDIENT,
    },
  ],
};

const gemstoneFuelTank: ForgeItem = {
  displayName: 'Gemstone Fuel Tank',
  imageName: 'Gemstone_Fuel_Tank',
  apiName: 'Gemstone Fuel Tank',
  whereToSell: 'auction',
  category: 'drillPart',
  secondsToForge: 30,
  ingredients: [
    {
      quantity: 1,
      item: TITANIUM_INFUSED_FUEL_TANK_INGREDIENT,
    },
    {
      quantity: 4,
      item: PRECURSOR_APPARATUS_INGREDIENT,
    },
    {
      quantity: 10,
      item: GEMSTONE_MIXTURE_INGREDIENT,
    },
  ],
};

const amethystGauntlet: ForgeItem = {
  displayName: 'Amethyst Gauntlet',
  imageName: 'Amethyst_Gauntlet',
  apiName: 'Amethyst Gauntlet',
  whereToSell: 'auction',
  category: 'equipment',
  secondsToForge: 86400,
  ingredients: [
    {
      quantity: 32,
      item: GLOSSY_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 2,
      item: FLAWLESS_AMETHYST_GEMSTONE_INGREDIENT,
    },
  ],
};

const jadeBelt: ForgeItem = {
  displayName: 'Jade Belt',
  imageName: 'Jade_Belt',
  apiName: 'Jade Belt',
  whereToSell: 'auction',
  category: 'equipment',
  secondsToForge: 86400,
  ingredients: [
    {
      quantity: 32,
      item: GLOSSY_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 2,
      item: FLAWLESS_JADE_GEMSTONE_INGREDIENT,
    },
  ],
};

const sapphireCloak: ForgeItem = {
  displayName: 'Sapphire Cloak',
  imageName: 'Sapphire_Cloak',
  apiName: 'Sapphire Cloak',
  whereToSell: 'auction',
  category: 'equipment',
  secondsToForge: 86400,
  ingredients: [
    {
      quantity: 32,
      item: GLOSSY_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 2,
      item: FLAWLESS_SAPPHIRE_GEMSTONE_INGREDIENT,
    },
  ],
};

const amberNecklace: ForgeItem = {
  displayName: 'Amber Necklace',
  imageName: 'Amber_Necklace',
  apiName: 'Amber Necklace',
  whereToSell: 'auction',
  category: 'equipment',
  secondsToForge: 86400,
  ingredients: [
    {
      quantity: 32,
      item: GLOSSY_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 2,
      item: FLAWLESS_AMBER_GEMSTONE_INGREDIENT,
    },
  ],
};

const blueCheeseGoblinOmelette: ForgeItem = {
  displayName: 'Blue Cheese Goblin Omelette',
  imageName: 'Blue_Cheese_Goblin_Omelette',
  apiName: 'Blue Cheese Goblin Omelette',
  whereToSell: 'auction',
  category: 'drillPart',
  secondsToForge: 64800,
  ingredients: [
    {
      quantity: 96,
      item: BLUE_GOBLIN_EGG_INGREDIENT,
    },
    {
      quantity: 1,
      item: FLAWLESS_SAPPHIRE_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 1,
      item: GOBLIN_OMELETTE_INGREDIENT,
    },
  ],
};

const titaniumDrillDRX655: ForgeItem = {
  displayName: 'Titanium Drill DR-X655',
  imageName: 'Titanium_Drill_DR-X655',
  apiName: 'Titanium Drill DR-X655',
  whereToSell: 'auction',
  category: 'tool',
  secondsToForge: 30,
  ingredients: [
    {
      quantity: 1,
      item: TITANIUM_DRILL_DRX555_INGREDIENT,
    },
    {
      quantity: 30,
      item: CORLEONITE_INGREDIENT,
    },
    {
      quantity: 1,
      item: FLAWLESS_RUBY_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 5,
      item: REFINED_DIAMOND_INGREDIENT,
    },
    {
      quantity: 16,
      item: GEMSTONE_MIXTURE_INGREDIENT,
    },
    {
      quantity: 32,
      item: REFINED_TITANIUM_INGREDIENT,
    },
    {
      quantity: 10,
      item: MITHRIL_PLATE_INGREDIENT,
    },
  ],
};

const jasperDrillX: ForgeItem = {
  displayName: 'Jasper Drill X',
  imageName: 'Jasper_Drill_X',
  apiName: 'Jasper Drill X',
  whereToSell: 'auction',
  category: 'tool',
  secondsToForge: 30,
  ingredients: [
    {
      quantity: 1,
      item: TOPAZ_DRILL_KGR12_INGREDIENT,
    },
    {
      quantity: 1,
      item: FLAWLESS_JASPER_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 100,
      item: TREASURITE_INGREDIENT,
    },
    {
      quantity: 16,
      item: MAGMA_CORE_INGREDIENT,
    },
  ],
};

const sapphirePolishedDrillEngine: ForgeItem = {
  displayName: 'Sapphire-Polished Drill Engine',
  imageName: 'Sapphire-Polished_Drill_Engine',
  apiName: 'Sapphire-Polished Drill Engine',
  whereToSell: 'auction',
  category: 'drillPart',
  secondsToForge: 30,
  ingredients: [
    {
      quantity: 1,
      item: RUBY_POLISHED_DRILL_ENGINE_INGREDIENT,
    },
    {
      quantity: 3,
      item: PERFECT_SAPPHIRE_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 8,
      item: PRECURSOR_APPARATUS_INGREDIENT,
    },
    {
      quantity: 16,
      item: PLASMA_INGREDIENT,
    },
    {
      quantity: 5,
      item: DRILL_MOTOR_INGREDIENT,
    },
  ],
};

const amberMaterial: ForgeItem = {
  displayName: 'Amber Material',
  imageName: 'Amber_Material',
  apiName: 'AMBER_MATERIAL',
  whereToSell: 'bazaar',
  category: 'reforge',
  secondsToForge: 21600,
  ingredients: [
    {
      quantity: 12,
      item: FINE_AMBER_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 1,
      item: GOLDEN_PLATE_INGREDIENT,
    },
  ],
};

const helmetOfDivan: ForgeItem = {
  displayName: 'Helmet of Divan',
  imageName: 'Helmet_of_Divan',
  apiName: 'Helmet of Divan',
  whereToSell: 'auction',
  category: 'armor',
  secondsToForge: 86400,
  ingredients: [
    {
      quantity: 5,
      item: DIVAN_FRAGMENT_INGREDIENT,
    },
    {
      quantity: 10,
      item: GEMSTONE_MIXTURE_INGREDIENT,
    },
    {
      quantity: 1,
      item: FLAWLESS_RUBY_GEMSTONE_INGREDIENT,
    },
  ],
};

const chestplateOfDivan: ForgeItem = {
  displayName: 'Chestplate of Divan',
  imageName: 'Golden_Chestplate',
  apiName: 'Chestplate of Divan',
  whereToSell: 'auction',
  category: 'armor',
  secondsToForge: 86400,
  ingredients: [
    {
      quantity: 8,
      item: DIVAN_FRAGMENT_INGREDIENT,
    },
    {
      quantity: 10,
      item: GEMSTONE_MIXTURE_INGREDIENT,
    },
    {
      quantity: 1,
      item: FLAWLESS_RUBY_GEMSTONE_INGREDIENT,
    },
  ],
};

const leggingsOfDivan: ForgeItem = {
  displayName: 'Leggings of Divan',
  imageName: 'Golden_Leggings',
  apiName: 'Leggings of Divan',
  whereToSell: 'auction',
  category: 'armor',
  secondsToForge: 86400,
  ingredients: [
    {
      quantity: 7,
      item: DIVAN_FRAGMENT_INGREDIENT,
    },
    {
      quantity: 10,
      item: GEMSTONE_MIXTURE_INGREDIENT,
    },
    {
      quantity: 1,
      item: FLAWLESS_RUBY_GEMSTONE_INGREDIENT,
    },
  ],
};

const bootsOfDivan: ForgeItem = {
  displayName: 'Boots of Divan',
  imageName: 'Golden_Boots',
  apiName: 'Boots of Divan',
  whereToSell: 'auction',
  category: 'armor',
  secondsToForge: 86400,
  ingredients: [
    {
      quantity: 4,
      item: DIVAN_FRAGMENT_INGREDIENT,
    },
    {
      quantity: 10,
      item: GEMSTONE_MIXTURE_INGREDIENT,
    },
    {
      quantity: 1,
      item: FLAWLESS_RUBY_GEMSTONE_INGREDIENT,
    },
  ],
};

const amberPolishedDrillEngine: ForgeItem = {
  displayName: 'Amber-Polished Drill Engine',
  imageName: 'Amber-Polished_Drill_Engine',
  apiName: 'Amber-Polished Drill Engine',
  whereToSell: 'auction',
  category: 'drillPart',
  secondsToForge: 30,
  ingredients: [
    {
      quantity: 1,
      item: SAPPHIRE_POLISHED_DRILL_ENGINE_INGREDIENT,
    },
    {
      quantity: 5,
      item: PERFECT_AMBER_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 16,
      item: PRECURSOR_APPARATUS_INGREDIENT,
    },
    {
      quantity: 32,
      item: PLASMA_INGREDIENT,
    },
    {
      quantity: 5,
      item: DRILL_MOTOR_INGREDIENT,
    },
  ],
};

const perfectlyCutFuelTank: ForgeItem = {
  displayName: 'Perfectly-Cut Fuel Tank',
  imageName: 'Perfectly-Cut_Fuel_Tank',
  apiName: 'Perfectly-Cut Fuel Tank',
  whereToSell: 'auction',
  category: 'drillPart',
  secondsToForge: 30,
  ingredients: [
    {
      quantity: 1,
      item: GEMSTONE_FUEL_TANK_INGREDIENT,
    },
    {
      quantity: 25,
      item: GEMSTONE_MIXTURE_INGREDIENT,
    },
    {
      quantity: 32,
      item: PLASMA_INGREDIENT,
    },
    {
      quantity: 16,
      item: PRECURSOR_APPARATUS_INGREDIENT,
    },
  ],
};

const divansDrill: ForgeItem = {
  displayName: "Divan's Drill",
  imageName: 'Divans_Drill',
  apiName: "Divan's Drill",
  whereToSell: 'auction',
  category: 'tool',
  secondsToForge: 30,
  ingredients: [
    {
      quantity: 1,
      item: DIVANS_ALLOY_INGREDIENT,
    },
    {
      quantity: 1,
      item: TITANIUM_DRILL_DRX655_INGREDIENT,
    },
    {
      quantity: 50000000,
      item: COIN_INGREDIENT,
    },
  ],
};

const divansPowderCoating: ForgeItem = {
  displayName: "Divan's Powder Coating",
  imageName: 'Divans_Powder_Coating',
  apiName: 'DIVAN_POWDER_COATING',
  whereToSell: 'bazaar',
  category: 'material',
  secondsToForge: 129600,
  ingredients: [
    {
      quantity: 32,
      item: GLOSSY_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 32,
      item: REFINED_MINERAL_INGREDIENT,
    },
    {
      quantity: 5,
      item: DIVAN_FRAGMENT_INGREDIENT,
    },
    {
      quantity: 16,
      item: ENCHANTED_GOLD_BLOCK_INGREDIENT,
    },
  ],
};

const trex: ForgeItem = {
  displayName: 'T-Rex Pet',
  imageName: 'T-Rex_Pet',
  apiName: 'T-Rex Pet',
  whereToSell: 'auction',
  category: 'pet',
  secondsToForge: 604800,
  ingredients: [
    {
      quantity: 1,
      item: FOOTPRINT_FOSSIL_INGREDIENT,
    },
    {
      quantity: 1,
      item: FLAWLESS_ONYX_GEMSTONE_INGREDIENT,
    },
  ],
};

const mammoth: ForgeItem = {
  displayName: 'Mammoth Pet',
  imageName: 'Mammoth_Pet',
  apiName: 'Mammoth Pet',
  whereToSell: 'auction',
  category: 'pet',
  secondsToForge: 604800,
  ingredients: [
    {
      quantity: 1,
      item: TUSK_FOSSIL_INGREDIENT,
    },
    {
      quantity: 1,
      item: FLAWLESS_ONYX_GEMSTONE_INGREDIENT,
    },
  ],
};

const spinosaurus: ForgeItem = {
  displayName: 'Spinosaurus Pet',
  imageName: 'Spinosaurus_Pet',
  apiName: 'Spinosaurus Pet',
  whereToSell: 'auction',
  category: 'pet',
  secondsToForge: 604800,
  ingredients: [
    {
      quantity: 1,
      item: SPINE_FOSSIL_INGREDIENT,
    },
    {
      quantity: 1,
      item: FLAWLESS_AQUAMARINE_GEMSTONE_INGREDIENT,
    },
  ],
};

const penguin: ForgeItem = {
  displayName: 'Penguin Pet',
  imageName: 'Penguin_Pet',
  apiName: 'Penguin Pet',
  whereToSell: 'auction',
  category: 'pet',
  secondsToForge: 604800,
  ingredients: [
    {
      quantity: 1,
      item: WEBBED_FOSSIL_INGREDIENT,
    },
    {
      quantity: 1,
      item: FLAWLESS_AQUAMARINE_GEMSTONE_INGREDIENT,
    },
  ],
};

const goblin: ForgeItem = {
  displayName: 'Goblin Pet',
  imageName: 'Goblin_Pet',
  apiName: 'Goblin Pet',
  whereToSell: 'auction',
  category: 'pet',
  secondsToForge: 604800,
  ingredients: [
    {
      quantity: 1,
      item: UGLY_FOSSIL_INGREDIENT,
    },
    {
      quantity: 1,
      item: FLAWLESS_AMBER_GEMSTONE_INGREDIENT,
    },
  ],
};

const ankylosaurus: ForgeItem = {
  displayName: 'Ankylosaurus Pet',
  imageName: 'Ankylosaurus_Pet',
  apiName: 'Ankylosaurus Pet',
  whereToSell: 'auction',
  category: 'pet',
  secondsToForge: 604800,
  ingredients: [
    {
      quantity: 1,
      item: CLUBBED_FOSSIL_INGREDIENT,
    },
    {
      quantity: 1,
      item: FLAWLESS_OPAL_GEMSTONE_INGREDIENT,
    },
  ],
};

const dwarvenHandwarmers: ForgeItem = {
  displayName: 'Dwarven Handwarmers',
  imageName: 'Dwarven_Handwarmers',
  apiName: 'Dwarven Handwarmers',
  whereToSell: 'auction',
  category: 'equipment',
  secondsToForge: 14400,
  ingredients: [
    {
      quantity: 1,
      item: UMBER_PLATE_INGREDIENT,
    },
    {
      quantity: 1,
      item: TUNGSTEN_PLATE_INGREDIENT,
    },
    {
      quantity: 1,
      item: FLAWLESS_JADE_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 1,
      item: FLAWLESS_AMBER_GEMSTONE_INGREDIENT,
    },
  ],
};

const reinforcedChisel: ForgeItem = {
  displayName: 'Reinforced Chisel',
  imageName: 'Reinforced_Chisel',
  apiName: 'Reinforced Chisel',
  whereToSell: 'auction',
  category: 'other',
  secondsToForge: 30,
  ingredients: [
    {
      quantity: 1,
      item: CHISEL_INGREDIENT,
    },
    {
      quantity: 2,
      item: REFINED_TUNGSTEN_INGREDIENT,
    },
    {
      quantity: 2,
      item: REFINED_UMBER_INGREDIENT,
    },
    {
      quantity: 1,
      item: BEJEWELED_HANDLE_INGREDIENT,
    },
  ],
};

const glacitePlatedChisel: ForgeItem = {
  displayName: 'Glacite-Plated Chisel',
  imageName: 'Glacite-Plated_Chisel',
  apiName: 'Glacite-Plated Chisel',
  whereToSell: 'auction',
  category: 'other',
  secondsToForge: 30,
  ingredients: [
    {
      quantity: 1,
      item: REINFORCED_CHISEL_INGREDIENT,
    },
    {
      quantity: 1,
      item: MITHRIL_PLATE_INGREDIENT,
    },
    {
      quantity: 8,
      item: GLACITE_AMALGAMATION_INGREDIENT,
    },
    {
      quantity: 1,
      item: BEJEWELED_HANDLE_INGREDIENT,
    },
  ],
};

const perfectChisel: ForgeItem = {
  displayName: 'Perfect Chisel',
  imageName: 'Perfect_Chisel',
  apiName: 'Perfect Chisel',
  whereToSell: 'auction',
  category: 'other',
  secondsToForge: 30,
  ingredients: [
    {
      quantity: 1,
      item: GLACITE_PLATED_CHISEL_INGREDIENT,
    },
    {
      quantity: 1,
      item: PERFECT_PLATE_INGREDIENT,
    },
    {
      quantity: 1,
      item: BEJEWELED_HANDLE_INGREDIENT,
    },
  ],
};

const dwarvenMetalTalisman: ForgeItem = {
  displayName: 'Dwarven Metal Talisman',
  imageName: 'Dwarven_Metal_Talisman',
  apiName: 'Dwarven Metal Talisman',
  whereToSell: 'auction',
  category: 'accessory',
  secondsToForge: 86400,
  ingredients: [
    {
      quantity: 4,
      item: REFINED_UMBER_INGREDIENT,
    },
    {
      quantity: 4,
      item: REFINED_TUNGSTEN_INGREDIENT,
    },
    {
      quantity: 4,
      item: GLACITE_AMALGAMATION_INGREDIENT,
    },
  ],
};

const portableCampfire: ForgeItem = {
  displayName: 'Portable Campfire',
  imageName: 'Furnace',
  apiName: 'Portable Campfire',
  whereToSell: 'auction',
  category: 'other',
  secondsToForge: 1800,
  ingredients: [
    {
      quantity: 1,
      item: REFINED_UMBER_INGREDIENT,
    },
    {
      quantity: 16,
      item: MATCH_STICKS_INGREDIENT,
    },
  ],
};

const tungstenRegulator: ForgeItem = {
  displayName: 'Tungsten Regulator',
  imageName: 'Tungsten_Regulator',
  apiName: 'Tungsten Regulator',
  whereToSell: 'auction',
  category: 'drillPart',
  secondsToForge: 64800,
  ingredients: [
    {
      quantity: 1,
      item: PERFECT_OPAL_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 5,
      item: FUEL_CANISTER_INGREDIENT,
    },
    {
      quantity: 5,
      item: TUNGSTEN_PLATE_INGREDIENT,
    },
  ],
};

const pendantOfDivan: ForgeItem = {
  displayName: 'Pendant of Divan',
  imageName: 'Pendant_of_Divan',
  apiName: 'Pendant of Divan',
  whereToSell: 'auction',
  category: 'equipment',
  secondsToForge: 604800,
  ingredients: [
    {
      quantity: 1,
      item: SHATTERED_LOCKET_INGREDIENT,
    },
    {
      quantity: 1,
      item: PERFECT_PLATE_INGREDIENT,
    },
    {
      quantity: 10,
      item: DIVAN_FRAGMENT_INGREDIENT,
    },
  ],
};

const skeletonKey: ForgeItem = {
  displayName: 'Skeleton Key',
  imageName: 'Skeleton_Key',
  apiName: 'SKELETON_KEY',
  whereToSell: 'bazaar',
  category: 'material',
  secondsToForge: 1800,
  ingredients: [
    {
      quantity: 1,
      item: BEJEWELED_HANDLE_INGREDIENT,
    },
    {
      quantity: 1,
      item: PERFECT_PLATE_INGREDIENT,
    },
  ],
};

const topazRod: ForgeItem = {
  displayName: 'Topaz Rod',
  imageName: 'Topaz_Rod',
  apiName: 'Topaz Rod',
  whereToSell: 'auction',
  category: 'tool',
  secondsToForge: 43200,
  ingredients: [
    {
      quantity: 2,
      item: FLAWLESS_TOPAZ_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 3,
      item: BEJEWELED_HANDLE_INGREDIENT,
    },
  ],
};

const powderOfOne: ForgeItem = {
  displayName: 'Powder of One',
  imageName: 'Powder_of_One',
  apiName: 'Powder of One',
  whereToSell: 'auction',
  category: 'accessory',
  secondsToForge: 3600,
  ingredients: [
    {
      quantity: 1,
      item: REFINED_MITHRIL_INGREDIENT,
    },
    {
      quantity: 1,
      item: REFINED_TITANIUM_INGREDIENT,
    },
  ],
};

const powderOfTheFew: ForgeItem = {
  displayName: 'Powder of the Few',
  imageName: 'Powder_of_the_Few',
  apiName: 'Powder of the Few',
  whereToSell: 'auction',
  category: 'accessory',
  secondsToForge: 3600,
  ingredients: [
    {
      quantity: 32,
      item: REFINED_MINERAL_INGREDIENT,
    },
    {
      quantity: 4,
      item: GEMSTONE_MIXTURE_INGREDIENT,
    },
    {
      quantity: 1,
      item: POWDER_OF_ONE_INGREDIENT,
    },
  ],
};

const powderOfTheMany: ForgeItem = {
  displayName: 'Powder of the Many',
  imageName: 'Powder_of_the_Many',
  apiName: 'Powder of the Many',
  whereToSell: 'auction',
  category: 'accessory',
  secondsToForge: 21600,
  ingredients: [
    {
      quantity: 4,
      item: GLACITE_AMALGAMATION_INGREDIENT,
    },
    {
      quantity: 32,
      item: GLOSSY_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 1,
      item: POWDER_OF_THE_FEW_INGREDIENT,
    },
  ],
};

const starfallSeasoning: ForgeItem = {
  displayName: 'Starfall Seasoning',
  imageName: 'Starfall_Seasoning',
  apiName: 'Starfall Seasoning',
  whereToSell: 'auction',
  category: 'drillPart',
  secondsToForge: 64800,
  ingredients: [
    {
      quantity: 16,
      item: TREASURITE_INGREDIENT,
    },
    {
      quantity: 64,
      item: STARFALL_INGREDIENT,
    },
  ],
};

const travelScrollToTheDwarvenForge: ForgeItem = {
  displayName: 'Travel Scroll to the Dwarven Forge',
  imageName: 'Empty_Map',
  apiName: 'Travel Scroll to the Dwarven Forge',
  whereToSell: 'auction',
  category: 'other',
  secondsToForge: 18000,
  ingredients: [
    {
      quantity: 48,
      item: MITHRIL_INGREDIENT,
    },
    {
      quantity: 80,
      item: TITANIUM_INGREDIENT,
    },
    {
      quantity: 16,
      item: ENCHANTED_ENDER_PEARL_INGREDIENT,
    },
    {
      quantity: 25000,
      item: COIN_INGREDIENT,
    },
  ],
};

const travelScrollToTheDwarvenBaseCamp: ForgeItem = {
  displayName: 'Travel Scroll to the Dwarven Base Camp',
  imageName: 'Empty_Map',
  apiName: 'Travel Scroll to the Dwarven Base Camp',
  whereToSell: 'auction',
  category: 'other',
  secondsToForge: 36000,
  ingredients: [
    {
      quantity: 1,
      item: FLAWLESS_ONYX_GEMSTONE_INGREDIENT,
    },
    {
      quantity: 16,
      item: ENCHANTED_ENDER_PEARL_INGREDIENT,
    },
    {
      quantity: 500000,
      item: COIN_INGREDIENT,
    },
  ],
};

const mithrilLantern: ForgeItem = {
  displayName: 'Mithril Lantern',
  imageName: 'Mithril_Lantern',
  apiName: 'Mithril Lantern',
  whereToSell: 'auction',
  category: 'other',
  secondsToForge: 1800,
  ingredients: [
    {
      quantity: 1,
      item: GOLEMHEART_LANTERN_INGREDIENT,
    },
    {
      quantity: 1,
      item: REFINED_MITHRIL_INGREDIENT,
    },
    {
      quantity: 16,
      item: ENCHANTED_EMERALD_INGREDIENT,
    },
  ],
};

const titaniumLantern: ForgeItem = {
  displayName: 'Titanium Lantern',
  imageName: 'Titanium_Lantern',
  apiName: 'Titanium Lantern',
  whereToSell: 'auction',
  category: 'other',
  secondsToForge: 14400,
  ingredients: [
    {
      quantity: 1,
      item: MITHRIL_LANTERN_INGREDIENT,
    },
    {
      quantity: 2,
      item: REFINED_TITANIUM_INGREDIENT,
    },
    {
      quantity: 1,
      item: ENCHANTED_EMERALD_BLOCK_INGREDIENT,
    },
  ],
};

const glaciteLantern: ForgeItem = {
  displayName: 'Glacite Lantern',
  imageName: 'Glacite_Lantern',
  apiName: 'Glacite Lantern',
  whereToSell: 'auction',
  category: 'other',
  secondsToForge: 43200,
  ingredients: [
    {
      quantity: 1,
      item: TITANIUM_LANTERN_INGREDIENT,
    },
    {
      quantity: 4,
      item: GLACITE_AMALGAMATION_INGREDIENT,
    },
    {
      quantity: 2,
      item: ENCHANTED_EMERALD_BLOCK_INGREDIENT,
    },
  ],
};

const willOWisp: ForgeItem = {
  displayName: "Will-o'-wisp",
  imageName: 'Will-o-wisp',
  apiName: "Will-o'-wisp",
  whereToSell: 'auction',
  category: 'other',
  secondsToForge: 86400,
  ingredients: [
    {
      quantity: 1,
      item: GLACITE_LANTERN_INGREDIENT,
    },
    {
      quantity: 1,
      item: CAGED_WISP_INGREDIENT,
    },
    {
      quantity: 1,
      item: PERFECT_PLATE_INGREDIENT,
    },
    {
      quantity: 1,
      item: EVERBURNING_FLAME_INGREDIENT,
    },
    {
      quantity: 8,
      item: ENCHANTED_EMERALD_BLOCK_INGREDIENT,
    },
  ],
};

export const forgeableItems: ForgeItem[] = [
  refinedDiamond,
  refinedMithril,
  refinedTitanium,
  refinedTungsten,
  refinedUmber,
  fuelCanister,
  bejeweledHandle,
  drillMotor,
  goldenPlate,
  mithrilPlate,
  tungstenPlate,
  umberPlate,
  gemstoneMixture,
  glaciteAmalgamation,
  perfectAmberGemstone,
  perfectAmethystGemstone,
  perfectAquamarineGemstone,
  perfectCitrineGemstone,
  perfectJadeGemstone,
  perfectJasperGemstone,
  perfectOnyxGemstone,
  perfectOpalGemstone,
  perfectPeridotGemstone,
  perfectRubyGemstone,
  perfectSapphireGemstone,
  perfectTopazGemstone,
  perfectPlate,
  beaconII,
  titaniumTalisman,
  diamonite,
  pocketIceberg,
  powerCrystal,
  bejeweledCollar,
  mithrilGauntlet,
  mithrilBelt,
  mithrilCloak,
  mithrilNecklace,
  tungstenKey,
  umberKey,
  frigidHusk,
  mithrilDrillSXR226,
  mithrilInfusedFuelTank,
  mithrilPlatedDrillEngine,
  beaconIII,
  titaniumRing,
  pureMithril,
  titaniumTesseract,
  dwarvenGeode,
  petrifiedStarfall,
  pestoGoblinOmelette,
  ammonite,
  rubyDrillTX15,
  titaniumGauntlet,
  titaniumBelt,
  titaniumCloak,
  titaniumNecklace,
  mole,
  mithrilDrillSXR326,
  titaniumPlatedDrillEngine,
  goblinOmelette,
  beaconIV,
  titaniumArtifact,
  scorchedTopaz,
  sunnySideGoblinOmelette,
  gemstoneDrillLT522,
  gleamingCrystal,
  titaniumDrillDRX355,
  titaniumDrillDRX455,
  titaniumDrillDRX555,
  titaniumInfusedFuelTank,
  beaconV,
  titaniumRelic,
  spicyGoblinOmelette,
  gemstoneChamber,
  topazDrillKGR12,
  rubyPolishedDrillEngine,
  gemstoneFuelTank,
  amethystGauntlet,
  jadeBelt,
  sapphireCloak,
  amberNecklace,
  blueCheeseGoblinOmelette,
  titaniumDrillDRX655,
  jasperDrillX,
  sapphirePolishedDrillEngine,
  amberMaterial,
  helmetOfDivan,
  chestplateOfDivan,
  leggingsOfDivan,
  bootsOfDivan,
  amberPolishedDrillEngine,
  perfectlyCutFuelTank,
  divansDrill,
  divansPowderCoating,
  trex,
  mammoth,
  spinosaurus,
  penguin,
  goblin,
  ankylosaurus,
  dwarvenHandwarmers,
  reinforcedChisel,
  glacitePlatedChisel,
  perfectChisel,
  dwarvenMetalTalisman,
  portableCampfire,
  tungstenRegulator,
  pendantOfDivan,
  skeletonKey,
  topazRod,
  powderOfOne,
  powderOfTheFew,
  powderOfTheMany,
  starfallSeasoning,
  travelScrollToTheDwarvenForge,
  travelScrollToTheDwarvenBaseCamp,
  mithrilLantern,
  titaniumLantern,
  glaciteLantern,
  willOWisp,
];

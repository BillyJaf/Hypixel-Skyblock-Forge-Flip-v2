import type { IngredientItem, Market } from '../types/forge';

const COIN_FORMATTER = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 1,
});

const COMPACT_FORMATTER = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export const formatCoins = (value: number, compact = false): string => {
  if (compact) {
    const abs = Math.abs(value);
    if (abs >= 999_995_000) {
      return `${COMPACT_FORMATTER.format(value / 1_000_000_000)}B`;
    }
    if (abs >= 1_000_000) {
      return `${COMPACT_FORMATTER.format(value / 1_000_000)}M`;
    }
  }
  const truncated = Math.trunc(value * 10) / 10 || 0;
  return COIN_FORMATTER.format(truncated);
};

export const formatPriceField = (
  value: number | null,
  isLoaded: boolean,
  compact = false
): string => {
  if (!isLoaded) {
    return 'Loading Data...';
  }
  if (value === null) {
    return 'No Data Available';
  }
  return formatCoins(value, compact);
};

const BAZAAR_DISPLAY_NAME_OVERRIDES: Readonly<Record<string, string>> = {
  DRILL_ENGINE: 'Drill Motor',
  FUEL_TANK: 'Fuel Canister',
  GOBLIN_EGG_BLUE: 'Blue Goblin Egg',
  GOBLIN_EGG_GREEN: 'Green Goblin Egg',
  GOBLIN_EGG_RED: 'Red Goblin Egg',
  GOBLIN_EGG_YELLOW: 'Yellow Goblin Egg',
  HELIX: 'Helix Fossil',
  MATCH_STICKS: 'Match-Sticks',
  MITHRIL_ORE: 'Mithril',
  TITANIUM_ORE: 'Titanium',
};

export const formatIngredientName = (item: IngredientItem): string => {
  if (item.whereToBuy === 'purse') {
    return 'Purse Coins';
  }
  if (item.whereToBuy === 'auction' || item.whereToBuy === 'free') {
    return item.apiName;
  }
  const override = BAZAAR_DISPLAY_NAME_OVERRIDES[item.apiName];
  if (override) {
    return override;
  }
  const words = item.apiName
    .split('_')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());
  if (words[words.length - 1] === 'Gem') {
    words[words.length - 1] = 'Gemstone';
  }
  return words.join(' ');
};

export const formatMarketLabel = (market: Market): string => {
  if (market === 'bazaar') {
    return 'BZ';
  }
  if (market === 'auction') {
    return 'AH';
  }
  if (market === 'free') {
    return 'Free';
  }
  return 'Purse';
};

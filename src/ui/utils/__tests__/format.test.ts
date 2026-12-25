import { describe, expect, it } from 'vitest';
import {
  formatCoins,
  formatIngredientName,
  formatMarketLabel,
  formatPriceField,
} from '../format';
import {
  BEACON_III_INGREDIENT,
  BLUE_GOBLIN_EGG_INGREDIENT,
  CHISEL_INGREDIENT,
  COIN_INGREDIENT,
  DRILL_MOTOR_INGREDIENT,
  ENCHANTED_DIAMOND_BLOCK_INGREDIENT,
  FINE_JADE_GEMSTONE_INGREDIENT,
  FLAWLESS_JASPER_GEMSTONE_INGREDIENT,
  FUEL_CANISTER_INGREDIENT,
  GREEN_GOBLIN_EGG_INGREDIENT,
  HELIX_FOSSIL_INGREDIENT,
  MATCH_STICKS_INGREDIENT,
  MITHRIL_INFUSED_FUEL_TANK_INGREDIENT,
  MITHRIL_INGREDIENT,
  PERFECT_RUBY_GEMSTONE_INGREDIENT,
  RED_GOBLIN_EGG_INGREDIENT,
  SHATTERED_LOCKET_INGREDIENT,
  TITANIUM_DRILL_DRX655_INGREDIENT,
  TITANIUM_INGREDIENT,
  YELLOW_GOBLIN_EGG_INGREDIENT,
} from '../ingredients';

describe('formatIngredientName', () => {
  it('returns Purse Coins for purse ingredients', () => {
    expect(formatIngredientName(COIN_INGREDIENT)).toBe('Purse Coins');
  });

  it('preserves exact casing for auction and free ingredients', () => {
    expect(formatIngredientName(CHISEL_INGREDIENT)).toBe('Chisel');
    expect(formatIngredientName(TITANIUM_DRILL_DRX655_INGREDIENT)).toBe(
      'Titanium Drill DR-X655'
    );
    expect(formatIngredientName(BEACON_III_INGREDIENT)).toBe('Beacon III');
    expect(formatIngredientName(MITHRIL_INFUSED_FUEL_TANK_INGREDIENT)).toBe(
      'Mithril-Infused Fuel Tank'
    );
    expect(formatIngredientName(SHATTERED_LOCKET_INGREDIENT)).toBe(
      'Shattered Locket'
    );
  });

  it('uses explicit overrides for non-obvious bazaar IDs', () => {
    expect(formatIngredientName(DRILL_MOTOR_INGREDIENT)).toBe('Drill Motor');
    expect(formatIngredientName(FUEL_CANISTER_INGREDIENT)).toBe(
      'Fuel Canister'
    );
    expect(formatIngredientName(BLUE_GOBLIN_EGG_INGREDIENT)).toBe(
      'Blue Goblin Egg'
    );
    expect(formatIngredientName(GREEN_GOBLIN_EGG_INGREDIENT)).toBe(
      'Green Goblin Egg'
    );
    expect(formatIngredientName(RED_GOBLIN_EGG_INGREDIENT)).toBe(
      'Red Goblin Egg'
    );
    expect(formatIngredientName(YELLOW_GOBLIN_EGG_INGREDIENT)).toBe(
      'Yellow Goblin Egg'
    );
    expect(formatIngredientName(HELIX_FOSSIL_INGREDIENT)).toBe('Helix Fossil');
    expect(formatIngredientName(MATCH_STICKS_INGREDIENT)).toBe('Match-Sticks');
    expect(formatIngredientName(MITHRIL_INGREDIENT)).toBe('Mithril');
    expect(formatIngredientName(TITANIUM_INGREDIENT)).toBe('Titanium');
  });

  it('expands trailing Gem to Gemstone for bazaar gem IDs', () => {
    expect(formatIngredientName(FINE_JADE_GEMSTONE_INGREDIENT)).toBe(
      'Fine Jade Gemstone'
    );
    expect(formatIngredientName(FLAWLESS_JASPER_GEMSTONE_INGREDIENT)).toBe(
      'Flawless Jasper Gemstone'
    );
    expect(formatIngredientName(PERFECT_RUBY_GEMSTONE_INGREDIENT)).toBe(
      'Perfect Ruby Gemstone'
    );
  });

  it('falls back to title case for standard bazaar IDs', () => {
    expect(formatIngredientName(ENCHANTED_DIAMOND_BLOCK_INGREDIENT)).toBe(
      'Enchanted Diamond Block'
    );
  });
});

describe('formatCoins', () => {
  it('formats full values with grouping and truncates to one decimal place', () => {
    expect(formatCoins(0)).toBe('0');
    expect(formatCoins(-0.05)).toBe('0');
    expect(formatCoins(1)).toBe('1');
    expect(formatCoins(-1)).toBe('-1');
    expect(formatCoins(1234)).toBe('1,234');
    expect(formatCoins(1234.59)).toBe('1,234.5');
    expect(formatCoins(1_500_000)).toBe('1,500,000');
    expect(formatCoins(-9876.59)).toBe('-9,876.5');
  });

  it('formats compact values for millions and billions', () => {
    expect(formatCoins(-0.05, true)).toBe('0');
    expect(formatCoins(1, true)).toBe('1');
    expect(formatCoins(-1, true)).toBe('-1');
    expect(formatCoins(999_999, true)).toBe('999,999');
    expect(formatCoins(1_000_000, true)).toBe('1M');
    expect(formatCoins(1_250_000, true)).toBe('1.25M');
    expect(formatCoins(-2_500_000, true)).toBe('-2.5M');
    expect(formatCoins(999_999_999, true)).toBe('1B');
    expect(formatCoins(1_000_000_000, true)).toBe('1B');
    expect(formatCoins(3_456_000_000, true)).toBe('3.46B');
    expect(formatCoins(-1_200_000_000, true)).toBe('-1.2B');
  });
});

describe('formatPriceField', () => {
  it('returns loading text before data is loaded', () => {
    expect(formatPriceField(1000, false)).toBe('Loading Data...');
    expect(formatPriceField(null, false, true)).toBe('Loading Data...');
  });

  it('returns unavailable text when loaded value is null', () => {
    expect(formatPriceField(null, true)).toBe('No Data Available');
    expect(formatPriceField(null, true, true)).toBe('No Data Available');
  });

  it('formats loaded numeric values in full or compact mode', () => {
    expect(formatPriceField(2_500_000, true)).toBe('2,500,000');
    expect(formatPriceField(2_500_000, true, true)).toBe('2.5M');
  });
});

describe('formatMarketLabel', () => {
  it('returns display labels for each market type', () => {
    expect(formatMarketLabel('bazaar')).toBe('BZ');
    expect(formatMarketLabel('auction')).toBe('AH');
    expect(formatMarketLabel('purse')).toBe('Purse');
    expect(formatMarketLabel('free')).toBe('Free');
  });
});

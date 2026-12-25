import { describe, expect, it } from 'vitest';
import type { Filters } from '../../context/FilterContext';
import type { ForgeItemCategory, SellMarket } from '../../types/forge';
import {
  applyFilters,
  defaultFilters,
  resetItemFilters,
  sanitizeFilters,
} from '../filters';

interface TestItem {
  displayName: string;
  whereToSell: SellMarket;
  category: ForgeItemCategory;
  secondsToForge: number;
  profit: number | null;
}

const sampleItems: TestItem[] = [
  {
    displayName: 'Bazaar Material',
    whereToSell: 'bazaar',
    category: 'material',
    secondsToForge: 3600,
    profit: 100,
  },
  {
    displayName: 'Perfect Ruby Gemstone',
    whereToSell: 'bazaar',
    category: 'gemstone',
    secondsToForge: 72000,
    profit: 500,
  },
  {
    displayName: 'Amber Material',
    whereToSell: 'bazaar',
    category: 'reforge',
    secondsToForge: 18000,
    profit: null,
  },
  {
    displayName: 'Ammonite Pet',
    whereToSell: 'auction',
    category: 'pet',
    secondsToForge: 259200,
    profit: 300,
  },
  {
    displayName: 'Titanium Drill',
    whereToSell: 'auction',
    category: 'tool',
    secondsToForge: 14400,
    profit: 200,
  },
];

describe('applyFilters', () => {
  it('does not mutate the input array', () => {
    const snapshot = [...sampleItems];
    const result = applyFilters(sampleItems, defaultFilters);

    expect(sampleItems).toEqual(snapshot);
    expect(result).not.toBe(sampleItems);
  });

  it('sorts items by profit descending with null profits last', () => {
    const result = applyFilters(sampleItems, defaultFilters);
    expect(result.map((i) => i.displayName)).toEqual([
      'Perfect Ruby Gemstone',
      'Ammonite Pet',
      'Titanium Drill',
      'Bazaar Material',
      'Amber Material',
    ]);
  });

  it('filters by market and category toggles', () => {
    expect(
      applyFilters(sampleItems, {
        ...defaultFilters,
        includeBazaarItems: false,
      }).map((i) => i.displayName)
    ).toEqual(['Ammonite Pet', 'Titanium Drill']);

    expect(
      applyFilters(sampleItems, {
        ...defaultFilters,
        includeAuctionItems: false,
      }).map((i) => i.displayName)
    ).toEqual(['Perfect Ruby Gemstone', 'Bazaar Material', 'Amber Material']);

    expect(
      applyFilters(sampleItems, {
        ...defaultFilters,
        includeGemstones: false,
        includeReforges: false,
        includePets: false,
        includeTools: false,
      }).map((i) => i.displayName)
    ).toEqual(['Bazaar Material']);
  });

  it('filters by searchItem directly', () => {
    const result = applyFilters(sampleItems, {
      ...defaultFilters,
      includeAuctionItems: false,
      searchItem: 'Titanium Drill',
    });
    expect(result.map((i) => i.displayName)).toEqual(['Titanium Drill']);
  });

  it('applies minForgeSeconds against effective forge time', () => {
    const result = applyFilters(sampleItems, {
      ...defaultFilters,
      minForgeSeconds: 72000,
      quickForgeLevel: 20, // 72000 * 0.7 = 50400 < 72000
    });
    expect(result.map((i) => i.displayName)).toEqual(['Ammonite Pet']);
  });
});

describe('resetItemFilters', () => {
  it('resets only filter fields while preserving settings', () => {
    const modified: Filters = {
      sortBy: 'Profit Per Forge',
      buyFrom: 'Buy Order',
      sellTo: 'Sell Offer',
      quickForgeLevel: 15,
      coleQuickForge: true,
      bazaarTaxRate: 0.01125,
      includeAuctionTax: true,
      includeBazaarItems: false,
      includeGemstones: false,
      includeReforges: false,
      includeAuctionItems: false,
      includePets: false,
      includeTools: false,
      minForgeSeconds: 3600,
      searchItem: 'Titanium Drill',
    };

    expect(resetItemFilters(modified)).toEqual({
      sortBy: 'Profit Per Forge',
      buyFrom: 'Buy Order',
      sellTo: 'Sell Offer',
      quickForgeLevel: 15,
      coleQuickForge: true,
      bazaarTaxRate: 0.01125,
      includeAuctionTax: true,
      includeBazaarItems: true,
      includeGemstones: true,
      includeReforges: true,
      includeAuctionItems: true,
      includePets: true,
      includeTools: true,
      minForgeSeconds: 0,
      searchItem: null,
    });
  });
});

describe('sanitizeFilters', () => {
  it('returns defaults for non-object values', () => {
    expect(sanitizeFilters(null)).toEqual(defaultFilters);
    expect(sanitizeFilters(undefined)).toEqual(defaultFilters);
    expect(sanitizeFilters('invalid')).toEqual(defaultFilters);
    expect(sanitizeFilters(123)).toEqual(defaultFilters);
    expect(sanitizeFilters([])).toEqual(defaultFilters);
  });

  it('keeps valid fields and always clears searchItem', () => {
    const valid = {
      sortBy: 'Profit Per Forge',
      buyFrom: 'Buy Order',
      sellTo: 'Sell Offer',
      searchItem: 'Refined Diamond',
      quickForgeLevel: 15,
      coleQuickForge: true,
      bazaarTaxRate: 0.01125,
      includeAuctionTax: true,
      minForgeSeconds: 3600,
      includeBazaarItems: false,
      includeGemstones: false,
      includeReforges: false,
      includeAuctionItems: false,
      includePets: false,
      includeTools: false,
    };

    expect(sanitizeFilters(valid)).toEqual({
      ...valid,
      searchItem: null,
    });
  });

  it('falls back per-field for invalid union values and wrong types', () => {
    const corrupted = {
      sortBy: null,
      buyFrom: 'Steal',
      sellTo: 42,
      bazaarTaxRate: 99,
      quickForgeLevel: 'bad',
      coleQuickForge: 'yes',
      includeAuctionTax: 1,
      minForgeSeconds: -5,
      includeBazaarItems: null,
      includeGemstones: 'false',
      includeReforges: false,
      includeAuctionItems: {},
      includePets: [],
      includeTools: false,
    };

    expect(sanitizeFilters(corrupted)).toEqual({
      ...defaultFilters,
      includeReforges: false,
      includeTools: false,
    });
  });

  it('clamps quickForgeLevel to integer 0..20 and rejects non-finite numbers', () => {
    expect(sanitizeFilters({ quickForgeLevel: -10 }).quickForgeLevel).toBe(0);
    expect(sanitizeFilters({ quickForgeLevel: 99 }).quickForgeLevel).toBe(20);
    expect(sanitizeFilters({ quickForgeLevel: 12.9 }).quickForgeLevel).toBe(12);
    expect(
      sanitizeFilters({ quickForgeLevel: Number.NaN }).quickForgeLevel
    ).toBe(defaultFilters.quickForgeLevel);
    expect(
      sanitizeFilters({ quickForgeLevel: Number.POSITIVE_INFINITY })
        .quickForgeLevel
    ).toBe(defaultFilters.quickForgeLevel);

    expect(
      sanitizeFilters({ minForgeSeconds: Number.NaN }).minForgeSeconds
    ).toBe(defaultFilters.minForgeSeconds);
    expect(
      sanitizeFilters({ minForgeSeconds: Number.POSITIVE_INFINITY })
        .minForgeSeconds
    ).toBe(defaultFilters.minForgeSeconds);
  });

  it('validates minForgeSeconds against the preset list', () => {
    for (const preset of [0, 600, 3600, 21600, 43200]) {
      expect(sanitizeFilters({ minForgeSeconds: preset }).minForgeSeconds).toBe(
        preset
      );
    }

    expect(sanitizeFilters({ minForgeSeconds: 120 }).minForgeSeconds).toBe(
      defaultFilters.minForgeSeconds
    );
    expect(sanitizeFilters({ minForgeSeconds: 7200 }).minForgeSeconds).toBe(
      defaultFilters.minForgeSeconds
    );
  });

  it('migrates legacy includeMarketTaxes preference into separate BZ and AH tax fields', () => {
    expect(
      sanitizeFilters({ includeMarketTaxes: false, bazaarTaxRate: 0.0125 })
    ).toMatchObject({
      bazaarTaxRate: 0,
      includeAuctionTax: false,
    });

    expect(
      sanitizeFilters({ includeMarketTaxes: true, bazaarTaxRate: 0.01125 })
    ).toMatchObject({
      bazaarTaxRate: 0.01125,
      includeAuctionTax: true,
    });
  });
});

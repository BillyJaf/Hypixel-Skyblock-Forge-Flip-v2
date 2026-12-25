import type { Filters } from '../context/FilterContext';
import type { ForgeItemCategory, SellMarket } from '../types/forge';
import type { BazaarTaxRate, BuyFrom, SellTo, SortBy } from '../types/sort';
import { getEffectiveForgeSeconds } from './time';

const VALID_SORT_BY: readonly SortBy[] = [
  'Profit Per Hour',
  'Profit Per Forge',
];
const VALID_BUY_FROM: readonly BuyFrom[] = ['Buy Order', 'Insta Buy'];
const VALID_SELL_TO: readonly SellTo[] = ['Sell Offer', 'Insta Sell'];
const VALID_BAZAAR_TAX_RATES: readonly BazaarTaxRate[] = [
  0, 0.0125, 0.01125, 0.01,
];
const VALID_MIN_FORGE_SECONDS: readonly number[] = [0, 600, 3600, 21600, 43200];

const isOneOf = <T>(values: readonly T[], value: unknown): value is T =>
  values.includes(value as T);

const asBoolean = (value: unknown, fallback: boolean): boolean =>
  typeof value === 'boolean' ? value : fallback;

export const defaultFilters: Filters = {
  sortBy: 'Profit Per Hour',
  buyFrom: 'Insta Buy',
  sellTo: 'Insta Sell',
  searchItem: null,
  quickForgeLevel: 0,
  coleQuickForge: false,
  bazaarTaxRate: 0,
  includeAuctionTax: false,
  minForgeSeconds: 0,
  includeBazaarItems: true,
  includeGemstones: true,
  includeReforges: true,
  includeAuctionItems: true,
  includePets: true,
  includeTools: true,
};

export const sanitizeFilters = (raw: unknown): Filters => {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ...defaultFilters };
  }

  const record = raw as Record<string, unknown>;

  const hasExplicitAuctionTax = typeof record.includeAuctionTax === 'boolean';
  const legacyMarketTaxes =
    typeof record.includeMarketTaxes === 'boolean'
      ? record.includeMarketTaxes
      : undefined;

  const includeAuctionTax = hasExplicitAuctionTax
    ? (record.includeAuctionTax as boolean)
    : (legacyMarketTaxes ?? defaultFilters.includeAuctionTax);

  const bazaarTaxRate: BazaarTaxRate =
    !hasExplicitAuctionTax && legacyMarketTaxes === false
      ? 0
      : isOneOf(VALID_BAZAAR_TAX_RATES, record.bazaarTaxRate)
        ? record.bazaarTaxRate
        : defaultFilters.bazaarTaxRate;

  return {
    sortBy: isOneOf(VALID_SORT_BY, record.sortBy)
      ? record.sortBy
      : defaultFilters.sortBy,
    buyFrom: isOneOf(VALID_BUY_FROM, record.buyFrom)
      ? record.buyFrom
      : defaultFilters.buyFrom,
    sellTo: isOneOf(VALID_SELL_TO, record.sellTo)
      ? record.sellTo
      : defaultFilters.sellTo,
    searchItem: null,
    quickForgeLevel:
      typeof record.quickForgeLevel === 'number' &&
      Number.isFinite(record.quickForgeLevel)
        ? Math.max(0, Math.min(20, Math.floor(record.quickForgeLevel)))
        : defaultFilters.quickForgeLevel,
    coleQuickForge: asBoolean(
      record.coleQuickForge,
      defaultFilters.coleQuickForge
    ),
    bazaarTaxRate,
    includeAuctionTax,
    minForgeSeconds: isOneOf(VALID_MIN_FORGE_SECONDS, record.minForgeSeconds)
      ? record.minForgeSeconds
      : defaultFilters.minForgeSeconds,
    includeBazaarItems: asBoolean(
      record.includeBazaarItems,
      defaultFilters.includeBazaarItems
    ),
    includeGemstones: asBoolean(
      record.includeGemstones,
      defaultFilters.includeGemstones
    ),
    includeReforges: asBoolean(
      record.includeReforges,
      defaultFilters.includeReforges
    ),
    includeAuctionItems: asBoolean(
      record.includeAuctionItems,
      defaultFilters.includeAuctionItems
    ),
    includePets: asBoolean(record.includePets, defaultFilters.includePets),
    includeTools: asBoolean(record.includeTools, defaultFilters.includeTools),
  };
};

export const resetItemFilters = (current: Filters): Filters => ({
  ...current,
  includeBazaarItems: true,
  includeGemstones: true,
  includeReforges: true,
  includeAuctionItems: true,
  includePets: true,
  includeTools: true,
  minForgeSeconds: 0,
  searchItem: null,
});

export const applyFilters = <
  T extends {
    displayName: string;
    whereToSell: SellMarket;
    category: ForgeItemCategory;
    secondsToForge: number;
    profit?: number | null;
  },
>(
  forgeItems: readonly T[],
  filters: Filters
): T[] => {
  if (filters.searchItem !== null) {
    return forgeItems.filter((item) => item.displayName === filters.searchItem);
  }

  let result = [...forgeItems];

  if (!filters.includeBazaarItems) {
    result = result.filter((forgeItem) => forgeItem.whereToSell !== 'bazaar');
  }

  if (!filters.includeGemstones) {
    result = result.filter((forgeItem) => forgeItem.category !== 'gemstone');
  }

  if (!filters.includeReforges) {
    result = result.filter((forgeItem) => forgeItem.category !== 'reforge');
  }

  if (!filters.includeAuctionItems) {
    result = result.filter((forgeItem) => forgeItem.whereToSell !== 'auction');
  }

  if (!filters.includePets) {
    result = result.filter((forgeItem) => forgeItem.category !== 'pet');
  }

  if (!filters.includeTools) {
    result = result.filter((forgeItem) => forgeItem.category !== 'tool');
  }

  if (filters.minForgeSeconds > 0) {
    result = result.filter(
      (forgeItem) =>
        getEffectiveForgeSeconds(
          forgeItem.secondsToForge,
          filters.quickForgeLevel,
          filters.coleQuickForge
        ) >= filters.minForgeSeconds
    );
  }

  return [...result].sort((item1, item2) => {
    const p1 = item1.profit ?? null;
    const p2 = item2.profit ?? null;
    if (p1 === null && p2 === null) {
      return 0;
    } else if (p1 === null) {
      return 1;
    } else if (p2 === null) {
      return -1;
    } else {
      return p2 - p1;
    }
  });
};

import { describe, expect, it } from 'vitest';
import type { QuickStatus } from '../../../api/types';
import type { ForgeItem } from '../../types/forge';
import { defaultFilters } from '../filters';
import {
  computeForgeItems,
  getAuctionBinTaxAmount,
  getAuctionBinTaxRate,
  normalizeBazaarPrices,
} from '../prices';

const makeQuickStatus = (
  productId: string,
  buyPrice: number,
  sellPrice: number,
  buyOrders = 10,
  sellOrders = 10
): QuickStatus => ({
  productId,
  buyPrice,
  sellPrice,
  buyVolume: 1000,
  sellVolume: 1000,
  buyMovingWeek: 10000,
  sellMovingWeek: 10000,
  buyOrders,
  sellOrders,
});

const bazaarCatalogItem: ForgeItem = {
  displayName: 'Test Bazaar Product',
  imageName: 'Refined_Diamond',
  apiName: 'TEST_PRODUCT',
  whereToSell: 'bazaar',
  category: 'material',
  secondsToForge: 7200, // 2 hours
  ingredients: [
    {
      quantity: 2,
      item: { apiName: 'BZ_ING', whereToBuy: 'bazaar' },
    },
    {
      quantity: 500,
      item: { apiName: 'COINS', whereToBuy: 'purse' },
    },
  ],
};

const auctionCatalogItem: ForgeItem = {
  displayName: 'Test Auction Product',
  imageName: 'Test_Auction_Product',
  apiName: 'Test Auction Product',
  whereToSell: 'auction',
  category: 'tool',
  secondsToForge: 3600, // 1 hour
  ingredients: [
    {
      quantity: 1,
      item: { apiName: 'AH_ING', whereToBuy: 'auction' },
    },
  ],
};

describe('normalizeBazaarPrices', () => {
  it('maps Hypixel quick_status buyPrice/sellPrice to insta/order fields', () => {
    const map = normalizeBazaarPrices([makeQuickStatus('ITEM_A', 120, 100)]);
    expect(map.ITEM_A).toEqual({
      buyOrderPrice: 100,
      instaBuyPrice: 120,
      sellOfferPrice: 120,
      instaSellPrice: 100,
    });
  });

  it('normalizes zero-order or invalid Bazaar prices to null', () => {
    const map = normalizeBazaarPrices([
      makeQuickStatus('FRIGID_HUSK', 120, 0, 10, 0),
      makeQuickStatus('NO_BUY_ORDERS', 0, 100, 0, 10),
    ]);
    expect(map.FRIGID_HUSK).toEqual({
      buyOrderPrice: null,
      instaBuyPrice: 120,
      sellOfferPrice: 120,
      instaSellPrice: null,
    });
    expect(map.NO_BUY_ORDERS).toEqual({
      buyOrderPrice: 100,
      instaBuyPrice: null,
      sellOfferPrice: null,
      instaSellPrice: 100,
    });
  });
});

describe('computeForgeItems', () => {
  const bazaarPrices = normalizeBazaarPrices([
    makeQuickStatus('TEST_PRODUCT', 5000, 4000),
    makeQuickStatus('BZ_ING', 1000, 800),
  ]);

  it('computes Bazaar buy-order vs insta-buy and sell-offer vs insta-sell', () => {
    // Insta Buy (2*1000 + 500 = 2500), Insta Sell (4000), 2h -> (4000 - 2500) / 2 = 750/hr
    const [insta] = computeForgeItems(
      [bazaarCatalogItem],
      bazaarPrices,
      {},
      { ...defaultFilters, buyFrom: 'Insta Buy', sellTo: 'Insta Sell' }
    );
    expect(insta.ingredientsPrice).toBe(2500);
    expect(insta.instaSellPrice).toBe(4000);
    expect(insta.sellOfferPrice).toBe(5000);
    expect(insta.profit).toBe(750);

    // Buy Order (2*800 + 500 = 2100), Sell Offer (5000), 2h -> (5000 - 2100) / 2 = 1450/hr
    const [orders] = computeForgeItems(
      [bazaarCatalogItem],
      bazaarPrices,
      {},
      { ...defaultFilters, buyFrom: 'Buy Order', sellTo: 'Sell Offer' }
    );
    expect(orders.ingredientsPrice).toBe(2100);
    expect(orders.profit).toBe(1450);
  });

  it('computes AH LBIN pricing for both product and auction ingredient', () => {
    const [ahItem] = computeForgeItems(
      [auctionCatalogItem],
      {},
      { 'Test Auction Product': 10_000, AH_ING: 3_000 },
      { ...defaultFilters, sortBy: 'Profit Per Forge' }
    );
    expect(ahItem.ingredientsPrice).toBe(3000);
    expect(ahItem.instaSellPrice).toBe(10000);
    expect(ahItem.sellOfferPrice).toBe(10000);
    expect(ahItem.profit).toBe(7000);
  });

  it('treats free ingredients as 0 coins and immediately fetched', () => {
    const freeItem: ForgeItem = {
      ...auctionCatalogItem,
      ingredients: [
        { quantity: 1, item: { apiName: 'Chisel', whereToBuy: 'free' } },
        { quantity: 2, item: { apiName: 'BZ_ING', whereToBuy: 'bazaar' } },
      ],
    };
    const [computed] = computeForgeItems(
      [freeItem],
      bazaarPrices,
      { 'Test Auction Product': 10_000 },
      { ...defaultFilters, buyFrom: 'Insta Buy', sortBy: 'Profit Per Forge' },
      true,
      false
    );
    expect(computed.ingredients[0].instaBuyPrice).toBe(0);
    expect(computed.ingredients[0].buyOrderPrice).toBe(0);
    expect(computed.ingredients[0].dataIsFetched).toBe(true);
    expect(computed.ingredientsPrice).toBe(2000);
    expect(computed.profit).toBe(8000);
  });

  it('returns null ingredientsPrice and profit when any ingredient lacks a price', () => {
    const [missingIng] = computeForgeItems(
      [bazaarCatalogItem],
      normalizeBazaarPrices([makeQuickStatus('TEST_PRODUCT', 5000, 4000)]),
      {},
      defaultFilters
    );
    expect(missingIng.ingredientsPrice).toBeNull();
    expect(missingIng.profit).toBeNull();
  });

  it('returns null profit when the product lacks a price', () => {
    const [missingProd] = computeForgeItems(
      [bazaarCatalogItem],
      normalizeBazaarPrices([makeQuickStatus('BZ_ING', 1000, 800)]),
      {},
      defaultFilters
    );
    expect(missingProd.ingredientsPrice).toBe(2500);
    expect(missingProd.profit).toBeNull();
  });

  it('returns null profit when a product has sellPrice 0 and sellOrders 0', () => {
    const [zeroOrderProd] = computeForgeItems(
      [bazaarCatalogItem],
      normalizeBazaarPrices([
        makeQuickStatus('TEST_PRODUCT', 5000, 0, 10, 0),
        makeQuickStatus('BZ_ING', 1000, 800),
      ]),
      {},
      { ...defaultFilters, buyFrom: 'Insta Buy', sellTo: 'Insta Sell' }
    );
    expect(zeroOrderProd.instaSellPrice).toBeNull();
    expect(zeroOrderProd.sellOfferPrice).toBe(5000);
    expect(zeroOrderProd.ingredientsPrice).toBe(2500);
    expect(zeroOrderProd.profit).toBeNull();
  });

  it('returns null ingredientsPrice and profit when an ingredient has sellPrice 0 and sellOrders 0 under Buy Order', () => {
    const [zeroOrderIng] = computeForgeItems(
      [bazaarCatalogItem],
      normalizeBazaarPrices([
        makeQuickStatus('TEST_PRODUCT', 5000, 4000),
        makeQuickStatus('BZ_ING', 1000, 0, 10, 0),
      ]),
      {},
      { ...defaultFilters, buyFrom: 'Buy Order', sellTo: 'Insta Sell' }
    );
    expect(zeroOrderIng.ingredients[0].buyOrderPrice).toBeNull();
    expect(zeroOrderIng.ingredientsPrice).toBeNull();
    expect(zeroOrderIng.profit).toBeNull();
  });

  it('returns null prices when buyPrice 0 and buyOrders 0 under Insta Buy or Sell Offer', () => {
    const [zeroBuyOrderIng] = computeForgeItems(
      [bazaarCatalogItem],
      normalizeBazaarPrices([
        makeQuickStatus('TEST_PRODUCT', 5000, 4000),
        makeQuickStatus('BZ_ING', 0, 800, 0, 10),
      ]),
      {},
      { ...defaultFilters, buyFrom: 'Insta Buy', sellTo: 'Insta Sell' }
    );
    expect(zeroBuyOrderIng.ingredients[0].instaBuyPrice).toBeNull();
    expect(zeroBuyOrderIng.ingredientsPrice).toBeNull();
    expect(zeroBuyOrderIng.profit).toBeNull();

    const [zeroBuyOrderProd] = computeForgeItems(
      [bazaarCatalogItem],
      normalizeBazaarPrices([
        makeQuickStatus('TEST_PRODUCT', 0, 4000, 0, 10),
        makeQuickStatus('BZ_ING', 1000, 800),
      ]),
      {},
      { ...defaultFilters, buyFrom: 'Buy Order', sellTo: 'Sell Offer' }
    );
    expect(zeroBuyOrderProd.sellOfferPrice).toBeNull();
    expect(zeroBuyOrderProd.ingredientsPrice).toBe(2100);
    expect(zeroBuyOrderProd.profit).toBeNull();
  });

  it('supports Profit Per Hour vs Profit Per Forge', () => {
    const [perHour] = computeForgeItems(
      [bazaarCatalogItem],
      bazaarPrices,
      {},
      { ...defaultFilters, sortBy: 'Profit Per Hour' }
    );
    const [perForge] = computeForgeItems(
      [bazaarCatalogItem],
      bazaarPrices,
      {},
      { ...defaultFilters, sortBy: 'Profit Per Forge' }
    );
    expect(perHour.profit).toBe(750);
    expect(perForge.profit).toBe(1500);
  });

  it('applies Bazaar and AH taxes independently', () => {
    const [bzTaxed] = computeForgeItems(
      [bazaarCatalogItem],
      bazaarPrices,
      {},
      {
        ...defaultFilters,
        sortBy: 'Profit Per Forge',
        bazaarTaxRate: 0.0125,
        includeAuctionTax: false,
      }
    );
    // 4000 * (1 - 0.0125) - 2500 = 3950 - 2500 = 1450
    expect(bzTaxed.profit).toBeCloseTo(1450, 6);

    const [ahTaxed] = computeForgeItems(
      [auctionCatalogItem],
      {},
      { 'Test Auction Product': 1_000_000, AH_ING: 500_000 },
      {
        ...defaultFilters,
        sortBy: 'Profit Per Forge',
        bazaarTaxRate: 0,
        includeAuctionTax: true,
      }
    );
    // 1M AH BIN has 1% listing + 0 claim tax (1M claim floor) = 10,000 -> 990,000 - 500,000 = 490,000
    expect(ahTaxed.profit).toBeCloseTo(490_000, 6);
  });

  it('returns null for Profit Per Hour and a valid value for Profit Per Forge when forge time is 0 seconds', () => {
    const instantItem: ForgeItem = {
      ...bazaarCatalogItem,
      secondsToForge: 0,
    };

    const [perHour] = computeForgeItems(
      [instantItem],
      bazaarPrices,
      {},
      {
        ...defaultFilters,
        buyFrom: 'Insta Buy',
        sellTo: 'Insta Sell',
        sortBy: 'Profit Per Hour',
      }
    );
    expect(perHour.ingredientsPrice).toBe(2500);
    expect(perHour.profit).toBeNull();

    const [perForge] = computeForgeItems(
      [instantItem],
      bazaarPrices,
      {},
      {
        ...defaultFilters,
        buyFrom: 'Insta Buy',
        sellTo: 'Insta Sell',
        sortBy: 'Profit Per Forge',
      }
    );
    expect(perForge.ingredientsPrice).toBe(2500);
    expect(perForge.profit).toBe(1500);
  });

  it('computes negative profits accurately for Profit Per Forge and Profit Per Hour', () => {
    const expensiveBazaarPrices = normalizeBazaarPrices([
      makeQuickStatus('TEST_PRODUCT', 2000, 1500),
      makeQuickStatus('BZ_ING', 1000, 900),
    ]);

    const [perForge] = computeForgeItems(
      [bazaarCatalogItem],
      expensiveBazaarPrices,
      {},
      {
        ...defaultFilters,
        buyFrom: 'Insta Buy',
        sellTo: 'Insta Sell',
        sortBy: 'Profit Per Forge',
      }
    );
    // 1500 - (2*1000 + 500) = -1000
    expect(perForge.profit).toBe(-1000);

    const [perHour] = computeForgeItems(
      [bazaarCatalogItem],
      expensiveBazaarPrices,
      {},
      {
        ...defaultFilters,
        buyFrom: 'Insta Buy',
        sellTo: 'Insta Sell',
        sortBy: 'Profit Per Hour',
      }
    );
    // -1000 / 2h = -500/hr
    expect(perHour.profit).toBe(-500);
  });

  it('tracks dataIsFetched independently for partially loaded Bazaar vs AH state', () => {
    const mixedItem: ForgeItem = {
      ...auctionCatalogItem,
      ingredients: [
        { quantity: 1, item: { apiName: 'AH_ING', whereToBuy: 'auction' } },
        { quantity: 2, item: { apiName: 'BZ_ING', whereToBuy: 'bazaar' } },
        { quantity: 100, item: { apiName: 'COINS', whereToBuy: 'purse' } },
        { quantity: 1, item: { apiName: 'Chisel', whereToBuy: 'free' } },
      ],
    };

    const [bzOnly] = computeForgeItems(
      [mixedItem],
      bazaarPrices,
      {},
      defaultFilters,
      true,
      false
    );
    expect(bzOnly.dataIsFetched).toBe(false);
    expect(bzOnly.ingredients[0].dataIsFetched).toBe(false); // auction
    expect(bzOnly.ingredients[1].dataIsFetched).toBe(true); // bazaar
    expect(bzOnly.ingredients[2].dataIsFetched).toBe(true); // purse
    expect(bzOnly.ingredients[3].dataIsFetched).toBe(true); // free
    expect(bzOnly.profit).toBeNull();

    const [ahOnly] = computeForgeItems(
      [mixedItem],
      {},
      { 'Test Auction Product': 10_000, AH_ING: 3_000 },
      defaultFilters,
      false,
      true
    );
    expect(ahOnly.dataIsFetched).toBe(true);
    expect(ahOnly.ingredients[0].dataIsFetched).toBe(true); // auction
    expect(ahOnly.ingredients[1].dataIsFetched).toBe(false); // bazaar
    expect(ahOnly.ingredients[2].dataIsFetched).toBe(true); // purse
    expect(ahOnly.ingredients[3].dataIsFetched).toBe(true); // free
    expect(ahOnly.profit).toBeNull();
  });
});

describe('getAuctionBinTaxAmount', () => {
  it('calculates exact AH BIN listing + claim tax with the 1M claim floor', () => {
    expect(getAuctionBinTaxAmount(0)).toBe(0);
    expect(getAuctionBinTaxAmount(500_000)).toBe(5_000);
    expect(getAuctionBinTaxAmount(1_000_000)).toBe(10_000);
    // 1% listing (10,050) + claim tax capped at 5,000 (1,005,000 - 1,000,000)
    expect(getAuctionBinTaxAmount(1_005_000)).toBe(15_050);
    // Above the ~1,010,101 crossover, full 1% claim tax applies
    expect(getAuctionBinTaxAmount(1_010_102)).toBeCloseTo(20_202.04, 6);
    expect(getAuctionBinTaxAmount(10_000_000)).toBe(300_000);
    expect(getAuctionBinTaxAmount(100_000_000)).toBe(3_500_000);
  });
});

describe('getAuctionBinTaxRate', () => {
  it('calculates tiered AH BIN listing + claim tax rates', () => {
    expect(getAuctionBinTaxRate(0)).toBe(0);
    expect(getAuctionBinTaxRate(500_000)).toBeCloseTo(0.01, 6);
    expect(getAuctionBinTaxRate(1_000_000)).toBeCloseTo(0.01, 6);
    expect(getAuctionBinTaxRate(1_005_000)).toBeCloseTo(15_050 / 1_005_000, 6);
    expect(getAuctionBinTaxRate(1_010_102)).toBeCloseTo(0.02, 6);
    expect(getAuctionBinTaxRate(10_000_000)).toBeCloseTo(0.03, 6);
    expect(getAuctionBinTaxRate(100_000_000)).toBeCloseTo(0.035, 6);
  });
});

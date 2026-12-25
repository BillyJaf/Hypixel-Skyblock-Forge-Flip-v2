import type { QuickStatus } from '../../api/types';
import type { Filters } from '../context/FilterContext';
import type {
  BazaarPrice,
  ComputedForgeItem,
  ComputedIngredient,
  ForgeItem,
  Ingredient,
  SellMarket,
} from '../types/forge';
import { getEffectiveForgeSeconds } from './time';

const validBazaarPrice = (price: number, orders: number): number | null =>
  Number.isFinite(price) && price > 0 && orders > 0 ? price : null;

export const normalizeBazaarPrices = (
  quickStatuses: readonly QuickStatus[]
): Record<string, BazaarPrice> => {
  const map: Record<string, BazaarPrice> = {};
  for (const quickStatus of quickStatuses) {
    const buyOrderPrice = validBazaarPrice(
      quickStatus.sellPrice,
      quickStatus.sellOrders
    );
    const instaBuyPrice = validBazaarPrice(
      quickStatus.buyPrice,
      quickStatus.buyOrders
    );
    map[quickStatus.productId] = {
      buyOrderPrice,
      instaBuyPrice,
      sellOfferPrice: instaBuyPrice,
      instaSellPrice: buyOrderPrice,
    };
  }
  return map;
};

export const computeForgeItems = (
  catalog: readonly ForgeItem[],
  bazaarPrices: Record<string, BazaarPrice>,
  auctionLbins: Record<string, number | null>,
  filters: Filters,
  bazaarLoaded = true,
  auctionLoaded = true
): ComputedForgeItem[] => {
  return catalog.map((item) =>
    computeForgeItem(
      item,
      bazaarPrices,
      auctionLbins,
      filters,
      bazaarLoaded,
      auctionLoaded
    )
  );
};

const computeIngredient = (
  ingredient: Ingredient,
  bazaarPrices: Record<string, BazaarPrice>,
  auctionLbins: Record<string, number | null>,
  bazaarLoaded: boolean,
  auctionLoaded: boolean
): ComputedIngredient => {
  const { item, quantity } = ingredient;

  if (item.whereToBuy === 'free') {
    return {
      quantity,
      item,
      instaBuyPrice: 0,
      buyOrderPrice: 0,
      dataIsFetched: true,
    };
  }

  if (item.whereToBuy === 'purse') {
    return {
      quantity,
      item,
      instaBuyPrice: 1,
      buyOrderPrice: 1,
      dataIsFetched: true,
    };
  }

  if (item.whereToBuy === 'bazaar') {
    const price = bazaarPrices[item.apiName];
    return {
      quantity,
      item,
      instaBuyPrice: price ? price.instaBuyPrice : null,
      buyOrderPrice: price ? price.buyOrderPrice : null,
      dataIsFetched: bazaarLoaded,
    };
  }

  const lbin = item.apiName in auctionLbins ? auctionLbins[item.apiName] : null;
  return {
    quantity,
    item,
    instaBuyPrice: lbin,
    buyOrderPrice: lbin,
    dataIsFetched: auctionLoaded,
  };
};

const computeForgeItem = (
  item: ForgeItem,
  bazaarPrices: Record<string, BazaarPrice>,
  auctionLbins: Record<string, number | null>,
  filters: Filters,
  bazaarLoaded: boolean,
  auctionLoaded: boolean
): ComputedForgeItem => {
  const ingredients = item.ingredients.map((ingredient) =>
    computeIngredient(
      ingredient,
      bazaarPrices,
      auctionLbins,
      bazaarLoaded,
      auctionLoaded
    )
  );

  let instaSellPrice: number | null = null;
  let sellOfferPrice: number | null = null;
  let dataIsFetched = true;

  if (item.whereToSell === 'bazaar') {
    const price = bazaarPrices[item.apiName];
    instaSellPrice = price ? price.instaSellPrice : null;
    sellOfferPrice = price ? price.sellOfferPrice : null;
    dataIsFetched = bazaarLoaded;
  } else if (item.whereToSell === 'auction') {
    let lbin: number | null = null;
    if (item.apiName in auctionLbins) {
      lbin = auctionLbins[item.apiName];
    } else if (item.displayName in auctionLbins) {
      lbin = auctionLbins[item.displayName];
    }
    instaSellPrice = lbin;
    sellOfferPrice = lbin;
    dataIsFetched = auctionLoaded;
  }

  const ingredientsPrice = calculateIngredientsPrice(ingredients, filters);
  const profit = calculateProfit(
    item.secondsToForge,
    item.whereToSell,
    instaSellPrice,
    sellOfferPrice,
    ingredientsPrice,
    filters
  );

  return {
    displayName: item.displayName,
    imageName: item.imageName,
    apiName: item.apiName,
    whereToSell: item.whereToSell,
    category: item.category,
    secondsToForge: item.secondsToForge,
    ingredients,
    instaSellPrice,
    sellOfferPrice,
    profit,
    ingredientsPrice,
    dataIsFetched,
  };
};

const calculateIngredientsPrice = (
  ingredients: readonly ComputedIngredient[],
  filters: Filters
): number | null => {
  let price = 0;
  for (const ingredient of ingredients) {
    const unitPrice =
      filters.buyFrom === 'Buy Order'
        ? ingredient.buyOrderPrice
        : ingredient.instaBuyPrice;
    if (unitPrice === null) {
      return null;
    }
    price += ingredient.quantity * unitPrice;
  }
  return price;
};

export const getAuctionBinTaxAmount = (sellPrice: number): number => {
  if (sellPrice <= 0) {
    return 0;
  }
  const listingFeeRate =
    sellPrice >= 100_000_000 ? 0.025 : sellPrice >= 10_000_000 ? 0.02 : 0.01;
  const listingFee = sellPrice * listingFeeRate;
  const claimTax = Math.min(
    sellPrice * 0.01,
    Math.max(0, sellPrice - 1_000_000)
  );
  return listingFee + claimTax;
};

export const getAuctionBinTaxRate = (sellPrice: number): number => {
  if (sellPrice <= 0) {
    return 0;
  }
  return getAuctionBinTaxAmount(sellPrice) / sellPrice;
};

const getNetSellPrice = (
  sellPrice: number,
  whereToSell: SellMarket,
  filters: Filters
): number => {
  if (whereToSell === 'bazaar') {
    return sellPrice * (1 - filters.bazaarTaxRate);
  }
  if (whereToSell === 'auction' && filters.includeAuctionTax) {
    return sellPrice - getAuctionBinTaxAmount(sellPrice);
  }
  return sellPrice;
};

const calculateProfit = (
  secondsToForge: number,
  whereToSell: SellMarket,
  instaSellPrice: number | null,
  sellOfferPrice: number | null,
  ingredientsPrice: number | null,
  filters: Filters
): number | null => {
  if (ingredientsPrice === null) {
    return null;
  }

  const sellPrice =
    filters.sellTo === 'Insta Sell' ? instaSellPrice : sellOfferPrice;
  if (sellPrice === null) {
    return null;
  }

  const effectiveSeconds = getEffectiveForgeSeconds(
    secondsToForge,
    filters.quickForgeLevel,
    filters.coleQuickForge
  );
  if (filters.sortBy !== 'Profit Per Forge' && effectiveSeconds <= 0) {
    return null;
  }

  const timeDivider =
    filters.sortBy === 'Profit Per Forge' ? 1 : effectiveSeconds / 3600;
  if (timeDivider <= 0) {
    return null;
  }

  const netSellPrice = getNetSellPrice(sellPrice, whereToSell, filters);
  return (netSellPrice - ingredientsPrice) / timeDivider;
};

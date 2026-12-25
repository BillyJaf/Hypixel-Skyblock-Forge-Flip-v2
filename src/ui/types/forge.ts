export type Market = 'bazaar' | 'auction' | 'purse' | 'free';
export type SellMarket = 'bazaar' | 'auction';

export type ForgeItemCategory =
  | 'material'
  | 'gemstone'
  | 'reforge'
  | 'pet'
  | 'tool'
  | 'armor'
  | 'equipment'
  | 'drillPart'
  | 'accessory'
  | 'other';

export interface IngredientItem {
  readonly apiName: string;
  readonly whereToBuy: Market;
}

export interface Ingredient {
  readonly quantity: number;
  readonly item: IngredientItem;
}

export interface ForgeItem {
  readonly displayName: string;
  readonly imageName: string;
  readonly apiName: string;
  readonly whereToSell: SellMarket;
  readonly category: ForgeItemCategory;
  readonly secondsToForge: number;
  readonly ingredients: readonly Ingredient[];
}

export interface BazaarPrice {
  buyOrderPrice: number | null;
  instaBuyPrice: number | null;
  sellOfferPrice: number | null;
  instaSellPrice: number | null;
}

export interface ComputedIngredient {
  quantity: number;
  item: IngredientItem;
  instaBuyPrice: number | null;
  buyOrderPrice: number | null; // If whereToBuy == auction, then there is no buy order price
  dataIsFetched: boolean;
}

export interface ComputedForgeItem {
  displayName: string;
  imageName: string;
  apiName: string;
  whereToSell: SellMarket;
  category: ForgeItemCategory;
  secondsToForge: number;
  ingredients: ComputedIngredient[];
  instaSellPrice: number | null;
  sellOfferPrice: number | null; // If whereToSell == auction, then there is no sell offer price
  profit: number | null;
  ingredientsPrice: number | null;
  dataIsFetched: boolean;
}

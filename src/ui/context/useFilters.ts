import type React from 'react';
import { createContext, useContext } from 'react';
import type { BazaarTaxRate, BuyFrom, SellTo, SortBy } from '../types/sort';

export interface Filters {
  sortBy: SortBy;
  buyFrom: BuyFrom;
  sellTo: SellTo;
  searchItem: string | null;
  quickForgeLevel: number;
  coleQuickForge: boolean;
  bazaarTaxRate: BazaarTaxRate;
  includeAuctionTax: boolean;
  minForgeSeconds: number;
  includeBazaarItems: boolean;
  includeGemstones: boolean;
  includeReforges: boolean;
  includeAuctionItems: boolean;
  includePets: boolean;
  includeTools: boolean;
}

export interface FilterForm {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
}

export const FiltersContext = createContext<FilterForm | undefined>(undefined);

export const useFilters = () => {
  const context = useContext(FiltersContext);
  if (!context) {
    throw new Error('No context provided.');
  }
  return context;
};

import { createContext, useContext } from 'react';
import type { BazaarPrice, ForgeItem } from '../types/forge';

export type FetchStatus = 'idle' | 'loading' | 'success' | 'error';

export interface AuctionProgress {
  loaded: number;
  total: number;
}

export interface Data {
  catalog: readonly ForgeItem[];
  bazaarPrices: Record<string, BazaarPrice>;
  bazaarLoaded: boolean;
  bazaarStatus: FetchStatus;
  bazaarError: string | null;
  bazaarLastUpdated: number | null;
  auctionLbins: Record<string, number | null>;
  auctionLoaded: boolean;
  auctionStatus: FetchStatus;
  auctionError: string | null;
  auctionLastUpdated: number | null;
  refetchBazaar: () => Promise<void>;
  refetchAuction: () => Promise<void>;
}

export const DataContext = createContext<Data | undefined>(undefined);
export const AuctionProgressContext = createContext<AuctionProgress | null>(
  null
);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('No context provided.');
  }
  return context;
};

export const useAuctionProgress = () => useContext(AuctionProgressContext);

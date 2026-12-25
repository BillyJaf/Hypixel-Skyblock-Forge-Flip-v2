import { forgeablePetSet, trackedAuctionItems } from '../ui/utils/itemGroups';
import {
  armourReforges,
  drillReforges,
  equipmentReforges,
  fishingRodReforges,
} from '../ui/utils/reforges';
import { fetchWithRetry } from './fetchWithRetry';
import type { AuctionResponse, Auction } from './types';

const AUCTIONS_URL = 'https://api.hypixel.net/v2/skyblock/auctions';
const AUCTION_FETCH_CONCURRENCY = 8;

const armourReforgeSet = new Set(armourReforges);
const drillReforgeSet = new Set(drillReforges);
const equipmentReforgeSet = new Set(equipmentReforges);
const fishingRodReforgeSet = new Set(fishingRodReforges);

const COSMETIC_SYMBOLS_RE = /[\uE000-\uF8FF✦✪⚚✿➊-➎]+/g;
const PET_NAME_RE = /^\[Lvl \d+\]\s+(?:\[[^\]]+\]\s+)?(.+)$/;

function normalizeItemName(name: string): string {
  return name.replace(COSMETIC_SYMBOLS_RE, '').replace(/\s+/g, ' ').trim();
}

export interface FetchAuctionOptions {
  signal?: AbortSignal;
  onProgress?: (completed: number, total: number) => void;
}

function createEmptyLBINs(): Record<string, number | null> {
  return Object.fromEntries(
    Array.from(trackedAuctionItems, (name) => [name, null])
  );
}

function processAuctions(
  auctions: Auction[],
  LBINs: Record<string, number | null>
): void {
  for (const auction of auctions) {
    if (!auction.bin || auction.claimed) continue;

    const normalizedName = normalizeItemName(auction.item_name);
    let displayName = normalizedName;

    const petMatch = PET_NAME_RE.exec(normalizedName);
    if (petMatch) {
      displayName = `${petMatch[1]} Pet`;
      if (forgeablePetSet.has(displayName) && auction.tier !== 'LEGENDARY') {
        continue;
      }
    } else if (
      !trackedAuctionItems.has(normalizedName) &&
      isReforged(normalizedName)
    ) {
      displayName = normalizedName.split(' ').slice(1).join(' ');
    }

    if (trackedAuctionItems.has(displayName)) {
      const current = LBINs[displayName];
      if (current == null || auction.starting_bid < current) {
        LBINs[displayName] = auction.starting_bid;
      }
    }
  }
}

export async function fetchAuctionLBINS(
  options: FetchAuctionOptions = {}
): Promise<Record<string, number | null>> {
  const { signal, onProgress } = options;
  const LBINs = createEmptyLBINs();

  const internalController = new AbortController();
  const abortFromCaller = () => internalController.abort();
  if (signal?.aborted) {
    internalController.abort();
  } else {
    signal?.addEventListener('abort', abortFromCaller, { once: true });
  }
  const internalSignal = internalController.signal;

  try {
    const firstResponse = await fetchWithRetry(AUCTIONS_URL, internalSignal);
    if (!firstResponse.ok) {
      throw new Error(
        `Failed to fetch auctions page 0: ${firstResponse.status} ${firstResponse.statusText}`
      );
    }

    const firstPage = (await firstResponse.json()) as AuctionResponse;
    if (!firstPage.success) {
      throw new Error(
        'Hypixel Auctions API returned an unsuccessful response.'
      );
    }

    const totalPages = firstPage.totalPages;
    processAuctions(firstPage.auctions, LBINs);
    let completedPages = Math.min(1, totalPages);
    onProgress?.(completedPages, totalPages);

    if (totalPages > 1) {
      let nextPage = 1;
      const workerCount = Math.min(AUCTION_FETCH_CONCURRENCY, totalPages - 1);

      const worker = async () => {
        while (nextPage < totalPages) {
          if (internalSignal.aborted) {
            throw new DOMException('Aborted', 'AbortError');
          }
          const page = nextPage++;
          const response = await fetchWithRetry(
            `${AUCTIONS_URL}?page=${page}`,
            internalSignal
          );
          if (internalSignal.aborted) {
            throw new DOMException('Aborted', 'AbortError');
          }
          if (!response.ok) {
            if (response.status === 404 && page > 0) {
              completedPages++;
              onProgress?.(completedPages, totalPages);
              continue;
            }
            throw new Error(
              `Failed to fetch auctions page ${page}: ${response.status} ${response.statusText}`
            );
          }
          const parsedPage = (await response.json()) as AuctionResponse;
          if (internalSignal.aborted) {
            throw new DOMException('Aborted', 'AbortError');
          }
          if (!parsedPage.success) {
            throw new Error(
              `Hypixel Auctions API returned an unsuccessful response for page ${page}.`
            );
          }
          processAuctions(parsedPage.auctions, LBINs);
          completedPages++;
          onProgress?.(completedPages, totalPages);
        }
      };

      await Promise.all(Array.from({ length: workerCount }, () => worker()));
    }

    return LBINs;
  } catch (err) {
    internalController.abort();
    throw err;
  } finally {
    signal?.removeEventListener('abort', abortFromCaller);
  }
}

const isReforged = (item_name: string) => {
  if (
    item_name.includes('Helmet') ||
    item_name.includes('Chestplate') ||
    item_name.includes('Leggings') ||
    item_name.includes('Boots')
  ) {
    return armourReforgeSet.has(item_name.split(' ')[0]);
  } else if (item_name.includes('Drill')) {
    return drillReforgeSet.has(item_name.split(' ')[0]);
  } else if (
    item_name.includes('Belt') ||
    item_name.includes('Cloak') ||
    item_name.includes('Gauntlet') ||
    item_name.includes('Necklace') ||
    item_name.includes('Pendant') ||
    item_name.includes('Handwarmers')
  ) {
    return equipmentReforgeSet.has(item_name.split(' ')[0]);
  } else if (item_name.includes('Rod')) {
    return fishingRodReforgeSet.has(item_name.split(' ')[0]);
  }
  return false;
};

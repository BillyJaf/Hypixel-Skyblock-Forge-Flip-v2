import { fetchWithRetry } from './fetchWithRetry';
import type { BazaarResponse, QuickStatus } from './types';

export interface FetchBazaarOptions {
  signal?: AbortSignal;
}

export async function fetchBazaarQuickStatus(
  options: FetchBazaarOptions = {}
): Promise<QuickStatus[]> {
  const { signal } = options;
  const response = await fetchWithRetry(
    'https://api.hypixel.net/v2/skyblock/bazaar',
    signal
  );

  if (!response.ok) {
    throw new Error(
      `Failed to fetch bazaar data: ${response.status} ${response.statusText}`
    );
  }

  const parsedData = (await response.json()) as BazaarResponse;
  return bazaarResponseToQuickStatus(parsedData);
}

const bazaarResponseToQuickStatus = (
  bazaarResponse: BazaarResponse
): QuickStatus[] => {
  if (!bazaarResponse.success) {
    throw new Error('Hypixel Bazaar API returned an unsuccessful response.');
  }
  return Object.values(bazaarResponse.products).map((p) => p.quick_status);
};

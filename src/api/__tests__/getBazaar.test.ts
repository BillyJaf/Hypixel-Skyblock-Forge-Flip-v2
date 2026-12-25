import { afterEach, describe, expect, it, vi } from 'vitest';
import type { BazaarResponse, QuickStatus } from '../types';
import { fetchBazaarQuickStatus } from '../getBazaar';

const makeQuickStatus = (productId: string): QuickStatus => ({
  productId,
  sellPrice: 100,
  sellVolume: 500,
  sellMovingWeek: 5000,
  sellOrders: 5,
  buyPrice: 120,
  buyVolume: 400,
  buyMovingWeek: 4000,
  buyOrders: 4,
});

describe('fetchBazaarQuickStatus', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('returns quick_status entries from Bazaar API response', async () => {
    const quickStatus = makeQuickStatus('REFINED_DIAMOND');
    const payload: BazaarResponse = {
      success: true,
      lastUpdated: 123456,
      products: {
        REFINED_DIAMOND: {
          product_id: 'REFINED_DIAMOND',
          quick_status: quickStatus,
        },
      },
    };

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      statusText: 'OK',
      json: async () => payload,
    } as Response);
    vi.stubGlobal('fetch', fetchMock);

    const controller = new AbortController();
    const result = await fetchBazaarQuickStatus({ signal: controller.signal });

    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.hypixel.net/v2/skyblock/bazaar',
      { signal: controller.signal }
    );
    expect(result).toEqual([quickStatus]);
  });

  it('throws on HTTP error', async () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error',
    } as Response);
    vi.stubGlobal('fetch', fetchMock);

    const promise = fetchBazaarQuickStatus();
    const assertion = expect(promise).rejects.toThrow(
      'Failed to fetch bazaar data: 500 Internal Server Error'
    );
    await vi.runAllTimersAsync();
    await assertion;
    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it('retries transient 429 and 503 responses and recovers cleanly', async () => {
    vi.useFakeTimers();
    const quickStatus = makeQuickStatus('REFINED_DIAMOND');
    const payload: BazaarResponse = {
      success: true,
      lastUpdated: 123456,
      products: {
        REFINED_DIAMOND: {
          product_id: 'REFINED_DIAMOND',
          quick_status: quickStatus,
        },
      },
    };

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: false,
        status: 429,
        statusText: 'Too Many Requests',
      } as Response)
      .mockResolvedValueOnce({
        ok: false,
        status: 503,
        statusText: 'Service Unavailable',
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        statusText: 'OK',
        json: async () => payload,
      } as Response);
    vi.stubGlobal('fetch', fetchMock);

    const promise = fetchBazaarQuickStatus();
    await vi.runAllTimersAsync();
    const result = await promise;

    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect(result).toEqual([quickStatus]);
  });

  it('aborts retry backoff delay when caller signal aborts', async () => {
    vi.useFakeTimers();
    const callerController = new AbortController();
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 429,
      statusText: 'Too Many Requests',
    } as Response);
    vi.stubGlobal('fetch', fetchMock);

    const promise = fetchBazaarQuickStatus({ signal: callerController.signal });
    await vi.waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    callerController.abort();
    await expect(promise).rejects.toMatchObject({ name: 'AbortError' });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('throws when API returns success: false', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        statusText: 'OK',
        json: async () => ({
          success: false,
          lastUpdated: 0,
          products: {},
        }),
      } as Response)
    );

    await expect(fetchBazaarQuickStatus()).rejects.toThrow(
      'Hypixel Bazaar API returned an unsuccessful response.'
    );
  });
});

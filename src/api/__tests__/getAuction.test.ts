import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Auction, AuctionResponse } from '../types';
import { fetchAuctionLBINS } from '../getAuction';

const makeAuction = (overrides: Partial<Auction> = {}): Auction => ({
  uuid: 'uuid-1',
  auctioneer: 'player-1',
  profile_id: 'profile-1',
  coop: [],
  start: 0,
  end: 1000,
  item_name: 'Mithril Drill SX-R226',
  item_lore: '',
  extra: '',
  category: 'misc',
  tier: 'RARE',
  starting_bid: 100_000,
  item_bytes: { type: 0, data: [] },
  claimed: false,
  claimed_bidders: [],
  highest_bid_amount: 0,
  bids: [],
  bin: true,
  ...overrides,
});

const makePageResponse = (
  page: number,
  totalPages: number,
  auctions: Auction[],
  success = true
): Response =>
  ({
    ok: true,
    status: 200,
    statusText: 'OK',
    json: async () =>
      ({
        success,
        page,
        totalPages,
        totalAuctions: auctions.length,
        lastUpdated: Date.now(),
        auctions,
      }) satisfies AuctionResponse,
  }) as Response;

describe('fetchAuctionLBINS', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('fetches page 0 once and fetches remaining pages when totalPages > 1', async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url === 'https://api.hypixel.net/v2/skyblock/auctions') {
        return makePageResponse(0, 3, [
          makeAuction({
            item_name: 'Mithril Drill SX-R226',
            starting_bid: 50_000,
          }),
        ]);
      }
      if (url.endsWith('?page=1')) {
        return makePageResponse(1, 3, [
          makeAuction({
            item_name: 'Mithril Drill SX-R226',
            starting_bid: 40_000,
          }),
        ]);
      }
      if (url.endsWith('?page=2')) {
        return makePageResponse(2, 3, [
          makeAuction({
            item_name: 'Mithril Drill SX-R226',
            starting_bid: 60_000,
          }),
        ]);
      }
      throw new Error(`Unexpected URL: ${url}`);
    });
    vi.stubGlobal('fetch', fetchMock);

    const lbins = await fetchAuctionLBINS();
    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect(
      fetchMock.mock.calls.filter(
        ([url]) => url === 'https://api.hypixel.net/v2/skyblock/auctions'
      )
    ).toHaveLength(1);
    expect(lbins['Mithril Drill SX-R226']).toBe(40_000);
  });

  it('resets LBIN map between calls so prices can increase', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        makePageResponse(0, 1, [
          makeAuction({
            item_name: 'Mithril Drill SX-R226',
            starting_bid: 10_000,
          }),
        ])
      )
      .mockResolvedValueOnce(
        makePageResponse(0, 1, [
          makeAuction({
            item_name: 'Mithril Drill SX-R226',
            starting_bid: 90_000,
          }),
        ])
      );
    vi.stubGlobal('fetch', fetchMock);

    const first = await fetchAuctionLBINS();
    const second = await fetchAuctionLBINS();

    expect(first['Mithril Drill SX-R226']).toBe(10_000);
    expect(second['Mithril Drill SX-R226']).toBe(90_000);
  });

  it('strips drill reforges when matching tracked drills', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      makePageResponse(0, 1, [
        makeAuction({
          item_name: 'Refined Mithril Drill SX-R226',
          starting_bid: 250_000,
        }),
      ])
    );
    vi.stubGlobal('fetch', fetchMock);

    const lbins = await fetchAuctionLBINS();
    expect(lbins['Mithril Drill SX-R226']).toBe(250_000);
  });

  it('matches reforged "Dwarven Handwarmers"', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      makePageResponse(0, 1, [
        makeAuction({
          item_name: 'Glistening Dwarven Handwarmers',
          starting_bid: 1_200_000,
        }),
      ])
    );
    vi.stubGlobal('fetch', fetchMock);

    const lbins = await fetchAuctionLBINS();
    expect(lbins['Dwarven Handwarmers']).toBe(1_200_000);
  });

  it('strips newly added armour, drill, equipment, and fishing rod reforges', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      makePageResponse(0, 1, [
        makeAuction({
          item_name: 'Dimensional Chestplate of Divan',
          starting_bid: 45_000_000,
        }),
        makeAuction({
          item_name: 'Lively Titanium Drill DR-X455',
          starting_bid: 80_000_000,
        }),
        makeAuction({
          item_name: 'Gleaming Pendant of Divan',
          starting_bid: 120_000_000,
        }),
        makeAuction({
          item_name: "Pitchin' Topaz Rod",
          starting_bid: 12_000_000,
        }),
      ])
    );
    vi.stubGlobal('fetch', fetchMock);

    const lbins = await fetchAuctionLBINS();
    expect(lbins['Chestplate of Divan']).toBe(45_000_000);
    expect(lbins['Titanium Drill DR-X455']).toBe(80_000_000);
    expect(lbins['Pendant of Divan']).toBe(120_000_000);
    expect(lbins['Topaz Rod']).toBe(12_000_000);
  });

  it('filters forgeable pets to LEGENDARY tier only and ignores non-BIN or claimed auctions', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      makePageResponse(0, 1, [
        makeAuction({
          item_name: '[Lvl 100] Ammonite ✦',
          tier: 'EPIC',
          starting_bid: 1_000_000,
        }),
        makeAuction({
          item_name: '[Lvl 1] Ammonite',
          tier: 'LEGENDARY',
          starting_bid: 5_000_000,
        }),
        makeAuction({
          item_name: 'Mithril Drill SX-R226',
          bin: false,
          starting_bid: 1,
        }),
        makeAuction({
          item_name: 'Mithril Drill SX-R226',
          claimed: true,
          starting_bid: 2,
        }),
      ])
    );
    vi.stubGlobal('fetch', fetchMock);

    const lbins = await fetchAuctionLBINS();
    expect(lbins['Ammonite Pet']).toBe(5_000_000);
    expect(lbins['Mithril Drill SX-R226']).toBeNull();
  });

  it('strips PUA glyphs, Master Stars, and bracketed pet tags', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      makePageResponse(0, 1, [
        makeAuction({
          item_name: '\uE000 Titanium Relic',
          starting_bid: 50_000_000,
        }),
        makeAuction({
          item_name: 'Jaded Helmet of Divan ✪✪✪✪✪➊',
          starting_bid: 30_000_000,
        }),
        makeAuction({
          item_name: '[Lvl 100] [1.2k⚔] Ammonite ✦',
          tier: 'LEGENDARY',
          starting_bid: 8_000_000,
        }),
      ])
    );
    vi.stubGlobal('fetch', fetchMock);

    const lbins = await fetchAuctionLBINS();
    expect(lbins['Titanium Relic']).toBe(50_000_000);
    expect(lbins['Helmet of Divan']).toBe(30_000_000);
    expect(lbins['Ammonite Pet']).toBe(8_000_000);
  });

  it('throws on HTTP error or unsuccessful API response', async () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 503,
      statusText: 'Service Unavailable',
    } as Response);
    vi.stubGlobal('fetch', fetchMock);

    const promise = fetchAuctionLBINS();
    const assertion = expect(promise).rejects.toThrow(
      'Failed to fetch auctions page 0: 503 Service Unavailable'
    );
    await vi.runAllTimersAsync();
    await assertion;
    expect(fetchMock).toHaveBeenCalledTimes(3);

    vi.useRealTimers();
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(makePageResponse(0, 1, [], false))
    );

    await expect(fetchAuctionLBINS()).rejects.toThrow(
      'Hypixel Auctions API returned an unsuccessful response.'
    );
  });

  it('retries transient 429 and 503 responses and recovers cleanly', async () => {
    vi.useFakeTimers();
    const page1Attempts: number[] = [];
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url === 'https://api.hypixel.net/v2/skyblock/auctions') {
        return makePageResponse(0, 2, [
          makeAuction({
            item_name: 'Mithril Drill SX-R226',
            starting_bid: 50_000,
          }),
        ]);
      }
      if (url.endsWith('?page=1')) {
        page1Attempts.push(page1Attempts.length + 1);
        if (page1Attempts.length === 1) {
          return {
            ok: false,
            status: 429,
            statusText: 'Too Many Requests',
          } as Response;
        }
        if (page1Attempts.length === 2) {
          return {
            ok: false,
            status: 503,
            statusText: 'Service Unavailable',
          } as Response;
        }
        return makePageResponse(1, 2, [
          makeAuction({
            item_name: 'Mithril Drill SX-R226',
            starting_bid: 35_000,
          }),
        ]);
      }
      throw new Error(`Unexpected URL: ${url}`);
    });
    vi.stubGlobal('fetch', fetchMock);

    const promise = fetchAuctionLBINS();
    await vi.runAllTimersAsync();
    const lbins = await promise;

    expect(page1Attempts).toHaveLength(3);
    expect(lbins['Mithril Drill SX-R226']).toBe(35_000);
  });

  it('aborts sibling in-flight page fetches when a worker fails', async () => {
    const callerController = new AbortController();
    const capturedSignals: Record<string, AbortSignal | undefined> = {};
    const fetchedUrls: string[] = [];

    const fetchMock = vi.fn(
      (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
        const url = String(input);
        fetchedUrls.push(url);
        const signal = init?.signal ?? undefined;
        capturedSignals[url] = signal;

        if (url === 'https://api.hypixel.net/v2/skyblock/auctions') {
          return Promise.resolve(makePageResponse(0, 20, []));
        }
        if (url.endsWith('?page=1')) {
          return Promise.resolve({
            ok: false,
            status: 400,
            statusText: 'Bad Request',
          } as Response);
        }
        return new Promise((_resolve, reject) => {
          signal?.addEventListener(
            'abort',
            () => reject(new DOMException('Aborted', 'AbortError')),
            { once: true }
          );
        });
      }
    );
    vi.stubGlobal('fetch', fetchMock);

    await expect(
      fetchAuctionLBINS({ signal: callerController.signal })
    ).rejects.toThrow('Failed to fetch auctions page 1: 400 Bad Request');

    expect(callerController.signal.aborted).toBe(false);
    const siblingSignals = Object.entries(capturedSignals).filter(
      ([url]) => url.includes('?page=') && !url.endsWith('?page=1')
    );
    expect(siblingSignals.length).toBeGreaterThan(0);
    for (const [, sig] of siblingSignals) {
      expect(sig?.aborted).toBe(true);
    }
    expect(fetchedUrls.length).toBeLessThan(20);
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

    const promise = fetchAuctionLBINS({ signal: callerController.signal });
    await vi.waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    callerController.abort();
    await expect(promise).rejects.toMatchObject({ name: 'AbortError' });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('does not emit onProgress after abort when a sibling json() resolves late', async () => {
    let resolveLateJson!: (value: AuctionResponse) => void;
    const lateJsonPromise = new Promise<AuctionResponse>((resolve) => {
      resolveLateJson = resolve;
    });
    const onProgress = vi.fn();

    const fetchMock = vi.fn((input: RequestInfo | URL): Promise<Response> => {
      const url = String(input);
      if (url === 'https://api.hypixel.net/v2/skyblock/auctions') {
        return Promise.resolve(makePageResponse(0, 3, []));
      }
      if (url.endsWith('?page=1')) {
        return Promise.resolve({
          ok: true,
          status: 200,
          statusText: 'OK',
          json: () => lateJsonPromise,
        } as Response);
      }
      if (url.endsWith('?page=2')) {
        return Promise.resolve({
          ok: false,
          status: 400,
          statusText: 'Bad Request',
        } as Response);
      }
      throw new Error(`Unexpected URL: ${url}`);
    });
    vi.stubGlobal('fetch', fetchMock);

    await expect(fetchAuctionLBINS({ onProgress })).rejects.toThrow(
      'Failed to fetch auctions page 2: 400 Bad Request'
    );

    resolveLateJson({
      success: true,
      page: 1,
      totalPages: 3,
      totalAuctions: 0,
      lastUpdated: Date.now(),
      auctions: [],
    });
    await Promise.resolve();

    expect(onProgress).toHaveBeenCalledTimes(1);
    expect(onProgress).toHaveBeenCalledWith(1, 3);
  });

  it('rejects with AbortError when caller aborts after response.json() resolves', async () => {
    const callerController = new AbortController();
    const onProgress = vi.fn();

    const fetchMock = vi.fn((input: RequestInfo | URL): Promise<Response> => {
      const url = String(input);
      if (url === 'https://api.hypixel.net/v2/skyblock/auctions') {
        return Promise.resolve(makePageResponse(0, 2, []));
      }
      if (url.endsWith('?page=1')) {
        return Promise.resolve({
          ok: true,
          status: 200,
          statusText: 'OK',
          json: async () => {
            callerController.abort();
            return {
              success: true,
              page: 1,
              totalPages: 2,
              totalAuctions: 1,
              lastUpdated: Date.now(),
              auctions: [
                makeAuction({
                  item_name: 'Mithril Drill SX-R226',
                  starting_bid: 50_000,
                }),
              ],
            } satisfies AuctionResponse;
          },
        } as Response);
      }
      throw new Error(`Unexpected URL: ${url}`);
    });
    vi.stubGlobal('fetch', fetchMock);

    await expect(
      fetchAuctionLBINS({ signal: callerController.signal, onProgress })
    ).rejects.toMatchObject({ name: 'AbortError' });

    expect(onProgress).toHaveBeenCalledTimes(1);
    expect(onProgress).toHaveBeenCalledWith(1, 2);
  });

  it('treats a 404 on a trailing page as an empty page and resolves cleanly', async () => {
    const onProgress = vi.fn();

    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url === 'https://api.hypixel.net/v2/skyblock/auctions') {
        return makePageResponse(0, 3, [
          makeAuction({
            item_name: 'Mithril Drill SX-R226',
            starting_bid: 50_000,
          }),
        ]);
      }
      if (url.endsWith('?page=1')) {
        return makePageResponse(1, 3, [
          makeAuction({
            item_name: 'Mithril Drill SX-R226',
            starting_bid: 40_000,
          }),
        ]);
      }
      if (url.endsWith('?page=2')) {
        return {
          ok: false,
          status: 404,
          statusText: 'Not Found',
        } as Response;
      }
      throw new Error(`Unexpected URL: ${url}`);
    });
    vi.stubGlobal('fetch', fetchMock);

    const lbins = await fetchAuctionLBINS({ onProgress });
    expect(lbins['Mithril Drill SX-R226']).toBe(40_000);
    expect(onProgress).toHaveBeenCalledTimes(3);
    expect(onProgress).toHaveBeenLastCalledWith(3, 3);
  });
});

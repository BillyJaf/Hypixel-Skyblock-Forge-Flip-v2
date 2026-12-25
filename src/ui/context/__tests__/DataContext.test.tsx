import { StrictMode } from 'react';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { QuickStatus } from '../../../api/types';
import { fetchAuctionLBINS } from '../../../api/getAuction';
import { fetchBazaarQuickStatus } from '../../../api/getBazaar';
import { DataProvider } from '../DataContext';
import { useAuctionProgress, useData } from '../useData';

let triggerProgress: ((loaded: number, total: number) => void) | undefined;
let resolveAuction:
  ((value: Record<string, number | null>) => void) | undefined;

vi.mock('../../../api/getBazaar', () => ({
  fetchBazaarQuickStatus: vi.fn(),
}));

vi.mock('../../../api/getAuction', () => ({
  fetchAuctionLBINS: vi.fn(),
}));

const mockedFetchBazaar = vi.mocked(fetchBazaarQuickStatus);
const mockedFetchAuction = vi.mocked(fetchAuctionLBINS);

const makeQuickStatus = (
  productId: string,
  buyPrice: number,
  sellPrice: number
): QuickStatus => ({
  productId,
  sellPrice,
  sellVolume: 100,
  sellMovingWeek: 1000,
  sellOrders: 5,
  buyPrice,
  buyVolume: 100,
  buyMovingWeek: 1000,
  buyOrders: 5,
});

describe('DataContext', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    triggerProgress = undefined;
    resolveAuction = undefined;

    mockedFetchBazaar.mockImplementation(() => new Promise(() => {}));
    mockedFetchAuction.mockImplementation(({ onProgress } = {}) => {
      triggerProgress = onProgress;
      return new Promise<Record<string, number | null>>((resolve) => {
        resolveAuction = resolve;
      });
    });
  });

  it('only re-renders auction progress consumers on progress ticks', async () => {
    let dataConsumerRenders = 0;
    let progressConsumerRenders = 0;

    const DataConsumer = () => {
      useData();
      dataConsumerRenders += 1;
      return <div>data</div>;
    };

    const ProgressConsumer = () => {
      const progress = useAuctionProgress();
      progressConsumerRenders += 1;
      return (
        <div>{progress ? `${progress.loaded}/${progress.total}` : 'idle'}</div>
      );
    };

    render(
      <DataProvider>
        <DataConsumer />
        <ProgressConsumer />
      </DataProvider>
    );

    const initialDataRenders = dataConsumerRenders;
    const initialProgressRenders = progressConsumerRenders;

    act(() => {
      triggerProgress?.(1, 70);
    });
    act(() => {
      triggerProgress?.(2, 70);
    });
    act(() => {
      triggerProgress?.(3, 70);
    });

    expect(screen.getByText('3/70')).toBeInTheDocument();
    expect(dataConsumerRenders).toBe(initialDataRenders);
    expect(progressConsumerRenders).toBe(initialProgressRenders + 3);

    await act(async () => {
      resolveAuction?.({});
    });

    expect(screen.getByText('idle')).toBeInTheDocument();
    expect(dataConsumerRenders).toBe(initialDataRenders + 1);
  });

  it('aborts first-mount requests under StrictMode and commits second-mount results', async () => {
    const bazaarSignals: AbortSignal[] = [];
    const auctionSignals: AbortSignal[] = [];

    mockedFetchBazaar.mockImplementation(({ signal } = {}) => {
      if (signal) bazaarSignals.push(signal);
      return Promise.resolve([
        makeQuickStatus(
          'REFINED_DIAMOND',
          bazaarSignals.length === 1 ? 111 : 222,
          bazaarSignals.length === 1 ? 100 : 200
        ),
      ]);
    });

    mockedFetchAuction.mockImplementation(({ signal } = {}) => {
      if (signal) auctionSignals.push(signal);
      return Promise.resolve({
        'Titanium Drill DR-X655': auctionSignals.length === 1 ? 1_000 : 2_000,
      });
    });

    const Consumer = () => {
      const { bazaarPrices, auctionLbins, bazaarStatus, auctionStatus } =
        useData();
      return (
        <div>
          <span data-testid="bz-status">{bazaarStatus}</span>
          <span data-testid="bz-price">
            {bazaarPrices.REFINED_DIAMOND?.instaBuyPrice ?? 'none'}
          </span>
          <span data-testid="ah-status">{auctionStatus}</span>
          <span data-testid="ah-price">
            {auctionLbins['Titanium Drill DR-X655'] ?? 'none'}
          </span>
        </div>
      );
    };

    render(
      <StrictMode>
        <DataProvider>
          <Consumer />
        </DataProvider>
      </StrictMode>
    );

    expect(await screen.findByText('222')).toBeInTheDocument();
    expect(screen.getByTestId('ah-price')).toHaveTextContent('2000');
    expect(screen.getByTestId('bz-status')).toHaveTextContent('success');
    expect(screen.getByTestId('ah-status')).toHaveTextContent('success');

    expect(bazaarSignals.length).toBeGreaterThanOrEqual(2);
    expect(bazaarSignals[0].aborted).toBe(true);
    expect(bazaarSignals[bazaarSignals.length - 1].aborted).toBe(false);

    expect(auctionSignals.length).toBeGreaterThanOrEqual(2);
    expect(auctionSignals[0].aborted).toBe(true);
    expect(auctionSignals[auctionSignals.length - 1].aborted).toBe(false);
  });

  it('refetch updates both product and ingredient prices', async () => {
    const user = userEvent.setup();

    mockedFetchBazaar
      .mockResolvedValueOnce([
        makeQuickStatus('REFINED_DIAMOND', 500, 400),
        makeQuickStatus('ENCHANTED_DIAMOND_BLOCK', 200, 180),
      ])
      .mockResolvedValueOnce([
        makeQuickStatus('REFINED_DIAMOND', 900, 800),
        makeQuickStatus('ENCHANTED_DIAMOND_BLOCK', 350, 320),
      ]);

    mockedFetchAuction.mockResolvedValue({
      'Mithril Drill SX-R226': 50_000,
    });

    const Consumer = () => {
      const { bazaarPrices, refetchBazaar } = useData();
      return (
        <div>
          <span data-testid="product">
            {bazaarPrices.REFINED_DIAMOND?.instaBuyPrice ?? 'none'}
          </span>
          <span data-testid="ingredient">
            {bazaarPrices.ENCHANTED_DIAMOND_BLOCK?.instaBuyPrice ?? 'none'}
          </span>
          <button onClick={() => void refetchBazaar()}>Refetch Bazaar</button>
        </div>
      );
    };

    render(
      <DataProvider>
        <Consumer />
      </DataProvider>
    );

    expect(await screen.findByText('500')).toBeInTheDocument();
    expect(screen.getByTestId('ingredient')).toHaveTextContent('200');

    await user.click(screen.getByRole('button', { name: 'Refetch Bazaar' }));

    expect(await screen.findByText('900')).toBeInTheDocument();
    expect(screen.getByTestId('ingredient')).toHaveTextContent('350');
  });

  it('retains previously loaded prices when a subsequent refresh fails', async () => {
    const user = userEvent.setup();
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});

    mockedFetchBazaar
      .mockResolvedValueOnce([makeQuickStatus('REFINED_DIAMOND', 500, 450)])
      .mockRejectedValueOnce(new Error('HTTP 503'));

    mockedFetchAuction
      .mockResolvedValueOnce({
        'Mithril Drill SX-R226': 75_000,
      })
      .mockRejectedValueOnce(new Error('Auction timeout'));

    const Consumer = () => {
      const {
        bazaarPrices,
        bazaarLoaded,
        bazaarStatus,
        bazaarError,
        auctionLbins,
        auctionLoaded,
        auctionStatus,
        auctionError,
        refetchBazaar,
        refetchAuction,
      } = useData();
      return (
        <div>
          <span data-testid="bz-loaded">{String(bazaarLoaded)}</span>
          <span data-testid="bz-status">{bazaarStatus}</span>
          <span data-testid="bz-error">{bazaarError ?? 'none'}</span>
          <span data-testid="bz-price">
            {bazaarPrices.REFINED_DIAMOND?.instaBuyPrice ?? 'none'}
          </span>
          <span data-testid="ah-loaded">{String(auctionLoaded)}</span>
          <span data-testid="ah-status">{auctionStatus}</span>
          <span data-testid="ah-error">{auctionError ?? 'none'}</span>
          <span data-testid="ah-price">
            {auctionLbins['Mithril Drill SX-R226'] ?? 'none'}
          </span>
          <button onClick={() => void refetchBazaar()}>Retry BZ</button>
          <button onClick={() => void refetchAuction()}>Retry AH</button>
        </div>
      );
    };

    render(
      <DataProvider>
        <Consumer />
      </DataProvider>
    );

    expect(await screen.findByText('500')).toBeInTheDocument();
    expect(screen.getByTestId('ah-price')).toHaveTextContent('75000');

    await user.click(screen.getByRole('button', { name: 'Retry BZ' }));
    await user.click(screen.getByRole('button', { name: 'Retry AH' }));

    expect(await screen.findByText('HTTP 503')).toBeInTheDocument();
    expect(await screen.findByText('Auction timeout')).toBeInTheDocument();

    expect(screen.getByTestId('bz-status')).toHaveTextContent('error');
    expect(screen.getByTestId('bz-loaded')).toHaveTextContent('true');
    expect(screen.getByTestId('bz-price')).toHaveTextContent('500');

    expect(screen.getByTestId('ah-status')).toHaveTextContent('error');
    expect(screen.getByTestId('ah-loaded')).toHaveTextContent('true');
    expect(screen.getByTestId('ah-price')).toHaveTextContent('75000');

    consoleErrorSpy.mockRestore();
  });
});

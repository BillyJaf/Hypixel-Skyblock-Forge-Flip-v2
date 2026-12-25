import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { DataContext, type Data } from '../../../context/useData';
import FetchErrorAlerts from '../FetchErrorAlerts';

const createMockData = (overrides: Partial<Data> = {}): Data => ({
  catalog: [],
  bazaarPrices: {},
  bazaarLoaded: false,
  bazaarStatus: 'success',
  bazaarError: null,
  bazaarLastUpdated: null,
  auctionLbins: {},
  auctionLoaded: false,
  auctionStatus: 'success',
  auctionError: null,
  auctionLastUpdated: null,
  refetchBazaar: vi.fn().mockResolvedValue(undefined),
  refetchAuction: vi.fn().mockResolvedValue(undefined),
  ...overrides,
});

describe('FetchErrorAlerts', () => {
  it('renders both Retry and Dismiss buttons and hides alert when dismissed', async () => {
    const user = userEvent.setup();
    const refetchBazaar = vi.fn().mockResolvedValue(undefined);
    const data = createMockData({
      bazaarStatus: 'error',
      bazaarError: 'Network error',
      refetchBazaar,
    });

    render(
      <DataContext.Provider value={data}>
        <FetchErrorAlerts />
      </DataContext.Provider>
    );

    expect(
      screen.getByText('Failed to load Bazaar prices: Network error')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'retry bazaar' })
    ).toBeInTheDocument();

    const dismissButton = screen.getByRole('button', {
      name: 'dismiss bazaar error',
    });
    expect(dismissButton).toBeInTheDocument();

    await user.click(dismissButton);

    expect(
      screen.queryByText('Failed to load Bazaar prices: Network error')
    ).not.toBeInTheDocument();
  });

  it('re-shows alert when a subsequent refresh fails after dismissal', async () => {
    const user = userEvent.setup();
    const baseData = createMockData({
      bazaarLoaded: true,
      bazaarStatus: 'error',
      bazaarError: 'Network error',
    });

    const { rerender } = render(
      <DataContext.Provider value={baseData}>
        <FetchErrorAlerts />
      </DataContext.Provider>
    );

    await user.click(
      screen.getByRole('button', { name: 'dismiss bazaar error' })
    );
    expect(screen.queryByText(/Bazaar refresh failed/)).not.toBeInTheDocument();

    // User triggers a manual refresh -> status cycles to loading
    rerender(
      <DataContext.Provider
        value={createMockData({
          bazaarLoaded: true,
          bazaarStatus: 'loading',
          bazaarError: null,
        })}
      >
        <FetchErrorAlerts />
      </DataContext.Provider>
    );

    // Refresh fails again (even with the same error message)
    rerender(
      <DataContext.Provider value={baseData}>
        <FetchErrorAlerts />
      </DataContext.Provider>
    );

    expect(
      screen.getByText(
        'Bazaar refresh failed (Network error). Showing previously loaded data.'
      )
    ).toBeInTheDocument();
  });

  it('triggers refetch when Retry is clicked', async () => {
    const user = userEvent.setup();
    const refetchAuction = vi.fn().mockResolvedValue(undefined);
    const data = createMockData({
      auctionStatus: 'error',
      auctionError: 'Timeout',
      refetchAuction,
    });

    render(
      <DataContext.Provider value={data}>
        <FetchErrorAlerts />
      </DataContext.Provider>
    );

    await user.click(screen.getByRole('button', { name: 'retry auction' }));
    expect(refetchAuction).toHaveBeenCalledTimes(1);
  });
});

import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DataContext, type Data } from '../../../context/useData';
import { FiltersContext, type Filters } from '../../../context/useFilters';
import type { ForgeItem } from '../../../types/forge';
import { defaultFilters, resetItemFilters } from '../../../utils/filters';
import FetchErrorAlerts from '../../feedback/FetchErrorAlerts';
import ItemDisplay from '../ItemDisplay';

const mockCatalog: ForgeItem[] = [
  {
    displayName: 'Lower Profit Item',
    imageName: 'Refined_Diamond',
    apiName: 'LOWER_ITEM',
    whereToSell: 'bazaar',
    category: 'material',
    secondsToForge: 3600,
    ingredients: [
      { quantity: 1, item: { apiName: 'ING_A', whereToBuy: 'bazaar' } },
    ],
  },
  {
    displayName: 'Higher Profit Item',
    imageName: 'Refined_Mithril',
    apiName: 'HIGHER_ITEM',
    whereToSell: 'bazaar',
    category: 'material',
    secondsToForge: 3600,
    ingredients: [
      { quantity: 1, item: { apiName: 'ING_A', whereToBuy: 'bazaar' } },
    ],
  },
];

const baseData: Data = {
  catalog: mockCatalog,
  bazaarPrices: {
    ING_A: {
      buyOrderPrice: 100,
      instaBuyPrice: 100,
      sellOfferPrice: 100,
      instaSellPrice: 100,
    },
    LOWER_ITEM: {
      buyOrderPrice: 200,
      instaBuyPrice: 200,
      sellOfferPrice: 200,
      instaSellPrice: 200,
    },
    HIGHER_ITEM: {
      buyOrderPrice: 1000,
      instaBuyPrice: 1000,
      sellOfferPrice: 1000,
      instaSellPrice: 1000,
    },
  },
  bazaarLoaded: true,
  bazaarStatus: 'success',
  bazaarError: null,
  bazaarLastUpdated: 1,
  auctionLbins: {},
  auctionLoaded: true,
  auctionStatus: 'success',
  auctionError: null,
  auctionLastUpdated: 1,
  refetchBazaar: vi.fn(async () => {}),
  refetchAuction: vi.fn(async () => {}),
};

const renderWithProviders = (
  dataOverrides: Partial<Data> = {},
  filterOverrides: Partial<Filters> = {}
) => {
  const data = { ...baseData, ...dataOverrides };
  const filters = { ...defaultFilters, ...filterOverrides };
  const setFilters = vi.fn();

  return render(
    <DataContext.Provider value={data}>
      <FiltersContext.Provider value={{ filters, setFilters }}>
        <ItemDisplay />
        <FetchErrorAlerts />
      </FiltersContext.Provider>
    </DataContext.Provider>
  );
};

describe('ItemDisplay', () => {
  it('renders loading state before prices are loaded', () => {
    renderWithProviders({
      bazaarPrices: {},
      bazaarLoaded: false,
      bazaarStatus: 'loading',
    });

    expect(screen.getAllByText('Loading Data...').length).toBeGreaterThan(0);
  });

  it('renders populated cards sorted by profit descending and updates sort immediately via the sort bar', () => {
    const setFilters = vi.fn();
    render(
      <DataContext.Provider value={baseData}>
        <FiltersContext.Provider
          value={{ filters: defaultFilters, setFilters }}
        >
          <ItemDisplay />
        </FiltersContext.Provider>
      </DataContext.Provider>
    );

    expect(screen.getByText('2 items')).toBeInTheDocument();
    const cards = screen
      .getAllByRole('button')
      .filter((el) => el.textContent?.includes('Click for ingredients'));
    expect(cards).toHaveLength(2);
    expect(cards[0]).toHaveTextContent('Higher Profit Item');
    expect(cards[1]).toHaveTextContent('Lower Profit Item');

    fireEvent.click(screen.getByRole('button', { name: 'Profit Per Forge' }));
    expect(setFilters).toHaveBeenCalledTimes(1);
    const updater = setFilters.mock.calls[0][0] as (prev: Filters) => Filters;
    expect(updater(defaultFilters).sortBy).toBe('Profit Per Forge');
  });

  it('renders empty state when no items match filters', () => {
    renderWithProviders(
      {},
      { includeBazaarItems: false, includeAuctionItems: false }
    );

    expect(
      screen.getByText('No forge items match your current filters')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Reset Filters' })
    ).toBeInTheDocument();
  });

  it('resets only item filters via setFilters updater when clicking Reset Filters', () => {
    const setFilters = vi.fn();
    const customFilters: Filters = {
      ...defaultFilters,
      sortBy: 'Profit Per Forge',
      buyFrom: 'Buy Order',
      sellTo: 'Sell Offer',
      quickForgeLevel: 20,
      coleQuickForge: true,
      bazaarTaxRate: 0.01,
      includeAuctionTax: true,
      includeBazaarItems: false,
      includeAuctionItems: false,
      minForgeSeconds: 3600,
      searchItem: 'Missing Item',
    };

    render(
      <DataContext.Provider value={baseData}>
        <FiltersContext.Provider value={{ filters: customFilters, setFilters }}>
          <ItemDisplay />
        </FiltersContext.Provider>
      </DataContext.Provider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Reset Filters' }));

    expect(setFilters).toHaveBeenCalledTimes(1);
    expect(setFilters).toHaveBeenCalledWith(resetItemFilters);

    const updater = setFilters.mock.calls[0][0] as (prev: Filters) => Filters;
    const nextFilters = updater(customFilters);
    expect(nextFilters).toMatchObject({
      sortBy: 'Profit Per Forge',
      buyFrom: 'Buy Order',
      sellTo: 'Sell Offer',
      quickForgeLevel: 20,
      coleQuickForge: true,
      bazaarTaxRate: 0.01,
      includeAuctionTax: true,
      includeBazaarItems: defaultFilters.includeBazaarItems,
      includeAuctionItems: defaultFilters.includeAuctionItems,
      minForgeSeconds: defaultFilters.minForgeSeconds,
      searchItem: null,
    });
  });

  it('opens breakdown modal when pressing Enter on a focused item card', () => {
    renderWithProviders();

    const cards = screen
      .getAllByRole('button')
      .filter((el) => el.textContent?.includes('Click for ingredients'));
    fireEvent.keyDown(cards[0], { key: 'Enter' });

    expect(
      screen.getByText('Product (Insta Sell):').parentElement
    ).toHaveTextContent('1,000');
  });

  it('renders error alert when fetching fails', () => {
    renderWithProviders({
      bazaarPrices: {},
      bazaarLoaded: false,
      bazaarStatus: 'error',
      bazaarError: 'HTTP 503',
    });

    expect(
      screen.getByText('Failed to load Bazaar prices: HTTP 503')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'retry bazaar' })
    ).toBeInTheDocument();
  });

  it('does not render Loading Data... on cards when initial bazaar fetch fails', () => {
    renderWithProviders({
      bazaarPrices: {},
      bazaarLoaded: false,
      bazaarStatus: 'error',
      bazaarError: 'HTTP 503',
    });

    expect(screen.queryByText('Loading Data...')).not.toBeInTheDocument();
    expect(screen.getAllByText('No Data Available').length).toBeGreaterThan(0);

    fireEvent.click(screen.getByText('Higher Profit Item'));
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    expect(screen.queryByText('Loading Data...')).not.toBeInTheDocument();
  });

  it('updates open breakdown modal live when prices finish loading', () => {
    const setFilters = vi.fn();
    const loadingData: Data = {
      ...baseData,
      bazaarPrices: {},
      bazaarLoaded: false,
      bazaarStatus: 'loading',
    };

    const { rerender } = render(
      <DataContext.Provider value={loadingData}>
        <FiltersContext.Provider
          value={{ filters: defaultFilters, setFilters }}
        >
          <ItemDisplay />
        </FiltersContext.Provider>
      </DataContext.Provider>
    );

    fireEvent.click(screen.getByText('Higher Profit Item'));
    expect(
      screen.getByText('Product (Insta Sell):').parentElement
    ).toHaveTextContent('Loading Data...');

    rerender(
      <DataContext.Provider value={baseData}>
        <FiltersContext.Provider
          value={{ filters: defaultFilters, setFilters }}
        >
          <ItemDisplay />
        </FiltersContext.Provider>
      </DataContext.Provider>
    );

    expect(
      screen.getByText('Product (Insta Sell):').parentElement
    ).toHaveTextContent('1,000');
  });

  it('shows Market Tax row with rate and deducted coins when enabled', () => {
    renderWithProviders(
      {},
      {
        bazaarTaxRate: 0.0125,
        sortBy: 'Profit Per Forge',
      }
    );

    fireEvent.click(screen.getByText('Higher Profit Item'));

    expect(screen.getByText('Market Tax (1.25% Bazaar):')).toBeInTheDocument();
    expect(
      screen.getByText('Market Tax (1.25% Bazaar):').parentElement
    ).toHaveTextContent('-12.5');
  });

  it('shows AH BIN Market Tax rate when viewing an auction item', () => {
    const ahCatalog: ForgeItem[] = [
      {
        displayName: 'AH Item',
        imageName: 'Refined_Diamond',
        apiName: 'AH_ITEM',
        whereToSell: 'auction',
        category: 'tool',
        secondsToForge: 7200,
        ingredients: [
          { quantity: 1, item: { apiName: 'ING_A', whereToBuy: 'bazaar' } },
        ],
      },
    ];

    renderWithProviders(
      {
        catalog: ahCatalog,
        auctionLbins: { AH_ITEM: 100_000_000 },
        auctionLoaded: true,
      },
      {
        includeAuctionTax: true,
        sortBy: 'Profit Per Forge',
      }
    );

    fireEvent.click(screen.getByText('AH Item'));

    expect(screen.getByText('Market Tax (3.5% AH BIN):')).toBeInTheDocument();
    expect(
      screen.getByText('Market Tax (3.5% AH BIN):').parentElement
    ).toHaveTextContent('-3,500,000');
  });

  it('labels card cost row as Ingredients Cost: for recipes with no Bazaar ingredients', () => {
    const nonBazaarCatalog: ForgeItem[] = [
      {
        displayName: "Divan's Drill",
        imageName: 'Divans_Drill',
        apiName: 'DIVAN_DRILL',
        whereToSell: 'auction',
        category: 'tool',
        secondsToForge: 3600,
        ingredients: [
          {
            quantity: 1,
            item: { apiName: 'Titanium Drill DR-X655', whereToBuy: 'auction' },
          },
          {
            quantity: 50_000_000,
            item: { apiName: 'Coin', whereToBuy: 'purse' },
          },
        ],
      },
    ];

    renderWithProviders(
      {
        catalog: nonBazaarCatalog,
        auctionLbins: {
          DIVAN_DRILL: 900_000_000,
          'Titanium Drill DR-X655': 500_000_000,
        },
      },
      { buyFrom: 'Buy Order' }
    );

    expect(screen.getByText('Ingredients Cost:')).toBeInTheDocument();
    expect(
      screen.queryByText('Ingredients Buy Order:')
    ).not.toBeInTheDocument();
  });

  it('shows (After Tax) suffix on card profit row when bazaar tax is enabled', () => {
    renderWithProviders(
      {},
      { bazaarTaxRate: 0.0125, sortBy: 'Profit Per Hour' }
    );

    expect(screen.getAllByText('Profit Per Hour (After Tax):')).toHaveLength(2);
  });

  it('hides Market Tax row when bazaar tax is off', () => {
    renderWithProviders({}, { bazaarTaxRate: 0 });

    fireEvent.click(screen.getByText('Higher Profit Item'));

    expect(screen.queryByText(/Market Tax/)).not.toBeInTheDocument();
  });

  it('shows Net Profit (Per Forge) alongside Profit Per Hour when sorting by Profit Per Hour', () => {
    const twoHourCatalog: ForgeItem[] = [
      {
        displayName: 'Two Hour Item',
        imageName: 'Refined_Diamond',
        apiName: 'HIGHER_ITEM',
        whereToSell: 'bazaar',
        category: 'material',
        secondsToForge: 7200,
        ingredients: [
          { quantity: 1, item: { apiName: 'ING_A', whereToBuy: 'bazaar' } },
        ],
      },
    ];

    renderWithProviders(
      { catalog: twoHourCatalog },
      {
        bazaarTaxRate: 0,
        quickForgeLevel: 0,
        coleQuickForge: false,
        sortBy: 'Profit Per Hour',
      }
    );

    fireEvent.click(screen.getByText('Two Hour Item'));

    const summary = screen.getByText('Net Profit (Per Forge):').parentElement!
      .parentElement!;
    expect(
      within(summary).getByText('Net Profit (Per Forge):').parentElement
    ).toHaveTextContent('900');
    expect(
      within(summary).getByText('Profit Per Hour:').parentElement
    ).toHaveTextContent('450');
  });
});

import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FiltersContext, type Filters } from '../../../context/useFilters';
import type { ComputedForgeItem } from '../../../types/forge';
import { defaultFilters } from '../../../utils/filters';
import ItemBreakdownModal from '../ItemBreakdownModal';

const mixedForgeItem: ComputedForgeItem = {
  displayName: 'Titanium Drill DR-X655',
  imageName: 'Titanium_Drill_DR-X655',
  apiName: 'Titanium Drill DR-X655',
  whereToSell: 'auction',
  category: 'tool',
  secondsToForge: 3600,
  ingredientsPrice: 105_500_000,
  sellOfferPrice: 200_000_000,
  instaSellPrice: 200_000_000,
  dataIsFetched: true,
  profit: 94_500_000,
  ingredients: [
    {
      quantity: 1,
      item: { apiName: 'Titanium Drill DR-X555', whereToBuy: 'auction' },
      buyOrderPrice: 100_000_000,
      instaBuyPrice: 100_000_000,
      dataIsFetched: true,
    },
    {
      quantity: 2,
      item: { apiName: 'ENCHANTED_DIAMOND_BLOCK', whereToBuy: 'bazaar' },
      buyOrderPrice: 200_000,
      instaBuyPrice: 250_000,
      dataIsFetched: true,
    },
    {
      quantity: 5_000_000,
      item: { apiName: 'Coin', whereToBuy: 'purse' },
      buyOrderPrice: 1,
      instaBuyPrice: 1,
      dataIsFetched: true,
    },
  ],
};

const renderModal = (
  forgeItem: ComputedForgeItem | null,
  filterOverrides: Partial<Filters> = {},
  onClose = vi.fn()
) => {
  const filters: Filters = { ...defaultFilters, ...filterOverrides };
  const setFilters = vi.fn();

  return {
    onClose,
    ...render(
      <FiltersContext.Provider value={{ filters, setFilters }}>
        <ItemBreakdownModal forgeItem={forgeItem} onClose={onClose} />
      </FiltersContext.Provider>
    ),
  };
};

describe('ItemBreakdownModal', () => {
  it('renders nothing when forgeItem is null', () => {
    renderModal(null);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('exposes a labeled dialog role when open', () => {
    renderModal(mixedForgeItem);
    const dialog = screen.getByRole('dialog', {
      name: 'Titanium Drill DR-X655',
    });
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute('aria-modal', 'true');
  });

  it('renders formatted AH, Bazaar, and Purse ingredient names and subtotals', () => {
    renderModal(mixedForgeItem, { buyFrom: 'Insta Buy' });

    const table = screen.getByRole('table', {
      name: 'ingredient cost breakdown',
    });

    const ahRow = within(table)
      .getByText('Titanium Drill DR-X555')
      .closest('tr')!;
    expect(within(ahRow).getByText('AH')).toBeInTheDocument();
    expect(within(ahRow).getByText('AH').parentElement).toHaveClass(
      'MuiChip-colorWarning'
    );
    expect(within(ahRow).getByText('1')).toBeInTheDocument();
    expect(within(ahRow).getAllByText('100,000,000')).toHaveLength(2);

    const bzRow = within(table)
      .getByText('Enchanted Diamond Block')
      .closest('tr')!;
    expect(within(bzRow).getByText('BZ')).toBeInTheDocument();
    expect(within(bzRow).getByText('BZ').parentElement).toHaveClass(
      'MuiChip-colorInfo'
    );
    expect(within(bzRow).getByText('2')).toBeInTheDocument();
    expect(within(bzRow).getByText('250,000')).toBeInTheDocument();
    expect(within(bzRow).getByText('500,000')).toBeInTheDocument();

    const purseRow = within(table).getByText('Purse Coins').closest('tr')!;
    expect(within(purseRow).getByText('Purse')).toBeInTheDocument();
    expect(within(purseRow).getAllByText('5,000,000').length).toBe(2);
    expect(within(purseRow).getByText('1')).toBeInTheDocument();

    expect(
      within(table).getByRole('columnheader', { name: 'Per Unit' })
    ).toBeInTheDocument();
  });

  it('updates live when updated forgeItem prices arrive while open', () => {
    const loadingItem: ComputedForgeItem = {
      ...mixedForgeItem,
      sellOfferPrice: null,
      instaSellPrice: null,
      dataIsFetched: false,
      profit: null,
      ingredients: mixedForgeItem.ingredients.map((ing) => ({
        ...ing,
        buyOrderPrice: null,
        instaBuyPrice: null,
        dataIsFetched: false,
      })),
    };

    const { rerender } = render(
      <FiltersContext.Provider
        value={{ filters: defaultFilters, setFilters: vi.fn() }}
      >
        <ItemBreakdownModal forgeItem={loadingItem} onClose={vi.fn()} />
      </FiltersContext.Provider>
    );

    expect(screen.getAllByText('Loading...').length).toBeGreaterThan(0);
    expect(screen.getByText('Product (LBIN):').parentElement).toHaveTextContent(
      'Loading Data...'
    );

    rerender(
      <FiltersContext.Provider
        value={{ filters: defaultFilters, setFilters: vi.fn() }}
      >
        <ItemBreakdownModal forgeItem={mixedForgeItem} onClose={vi.fn()} />
      </FiltersContext.Provider>
    );

    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    expect(screen.getByText('Product (LBIN):').parentElement).toHaveTextContent(
      '200,000,000'
    );
  });

  it('displays Market Tax row when enabled and hides it when disabled', () => {
    const { rerender } = render(
      <FiltersContext.Provider
        value={{
          filters: {
            ...defaultFilters,
            includeAuctionTax: true,
            sortBy: 'Profit Per Forge',
          },
          setFilters: vi.fn(),
        }}
      >
        <ItemBreakdownModal forgeItem={mixedForgeItem} onClose={vi.fn()} />
      </FiltersContext.Provider>
    );

    expect(screen.getByText('Market Tax (3.5% AH BIN):')).toBeInTheDocument();
    expect(
      screen.getByText('Market Tax (3.5% AH BIN):').parentElement
    ).toHaveTextContent('-7,000,000');

    rerender(
      <FiltersContext.Provider
        value={{
          filters: {
            ...defaultFilters,
            includeAuctionTax: false,
            sortBy: 'Profit Per Forge',
          },
          setFilters: vi.fn(),
        }}
      >
        <ItemBreakdownModal forgeItem={mixedForgeItem} onClose={vi.fn()} />
      </FiltersContext.Provider>
    );

    expect(screen.queryByText(/Market Tax/)).not.toBeInTheDocument();
  });

  it('displays exact 1.125% Bazaar tax rate without rounding to 1.13%', () => {
    const bazaarForgeItem: ComputedForgeItem = {
      ...mixedForgeItem,
      whereToSell: 'bazaar',
      sellOfferPrice: 1_000_000,
      instaSellPrice: 900_000,
    };

    renderModal(bazaarForgeItem, {
      bazaarTaxRate: 0.01125,
      sellTo: 'Sell Offer',
      sortBy: 'Profit Per Forge',
    });

    expect(screen.getByText('Market Tax (1.125% Bazaar):')).toBeInTheDocument();
    expect(
      screen.getByText('Market Tax (1.125% Bazaar):').parentElement
    ).toHaveTextContent('-11,250');
  });

  it('displays effective AH BIN tax rate and exact amount in the 1M claim-tax floor band', () => {
    const floorBandItem: ComputedForgeItem = {
      ...mixedForgeItem,
      whereToSell: 'auction',
      sellOfferPrice: 1_005_000,
      instaSellPrice: 1_005_000,
    };

    renderModal(floorBandItem, {
      includeAuctionTax: true,
      sortBy: 'Profit Per Forge',
    });

    // 1% listing (10,050) + capped claim tax (5,000) = 15,050 -> ~1.498% effective rate
    expect(screen.getByText('Market Tax (1.498% AH BIN):')).toBeInTheDocument();
    expect(
      screen.getByText('Market Tax (1.498% AH BIN):').parentElement
    ).toHaveTextContent('-15,050');
  });

  it('omits buy method label when recipe has no Bazaar ingredients', () => {
    const nonBazaarItem: ComputedForgeItem = {
      ...mixedForgeItem,
      displayName: "Divan's Drill",
      ingredients: [
        {
          quantity: 1,
          item: { apiName: 'Titanium Drill DR-X655', whereToBuy: 'auction' },
          buyOrderPrice: 500_000_000,
          instaBuyPrice: 500_000_000,
          dataIsFetched: true,
        },
        {
          quantity: 50_000_000,
          item: { apiName: 'Coin', whereToBuy: 'purse' },
          buyOrderPrice: 1,
          instaBuyPrice: 1,
          dataIsFetched: true,
        },
      ],
    };

    renderModal(nonBazaarItem, { buyFrom: 'Insta Buy' });

    expect(screen.getByText('Total Ingredients:')).toBeInTheDocument();
    expect(screen.queryByText(/Insta Buy/)).not.toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', async () => {
    const user = userEvent.setup();
    const { onClose } = renderModal(mixedForgeItem);

    await user.click(screen.getByRole('button', { name: 'close breakdown' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('renders free (Chisel) ingredient row with Free badge and 0', () => {
    const itemWithFreeIngredient: ComputedForgeItem = {
      ...mixedForgeItem,
      ingredients: [
        {
          quantity: 1,
          item: { apiName: 'Chisel', whereToBuy: 'free' },
          buyOrderPrice: 0,
          instaBuyPrice: 0,
          dataIsFetched: true,
        },
        ...mixedForgeItem.ingredients.slice(1),
      ],
    };

    renderModal(itemWithFreeIngredient);

    const table = screen.getByRole('table', {
      name: 'ingredient cost breakdown',
    });
    const freeRow = within(table).getByText('Chisel').closest('tr')!;
    expect(within(freeRow).getByText('Free')).toBeInTheDocument();
    expect(within(freeRow).getByText('1')).toBeInTheDocument();
    expect(within(freeRow).getAllByText('0')).toHaveLength(2);
  });

  it('renders N/A unit and subtotal when an ingredient is loaded with a null price', () => {
    const itemWithMissingPrice: ComputedForgeItem = {
      ...mixedForgeItem,
      ingredientsPrice: null,
      profit: null,
      ingredients: [
        {
          quantity: 2,
          item: { apiName: 'Titanium Drill DR-X555', whereToBuy: 'auction' },
          buyOrderPrice: null,
          instaBuyPrice: null,
          dataIsFetched: true,
        },
      ],
    };

    renderModal(itemWithMissingPrice, { buyFrom: 'Buy Order' });

    const table = screen.getByRole('table', {
      name: 'ingredient cost breakdown',
    });
    const row = within(table)
      .getByText('Titanium Drill DR-X555')
      .closest('tr')!;
    expect(within(row).getAllByText('N/A')).toHaveLength(2);
    expect(
      screen.getByText('Total Ingredients:').parentElement
    ).toHaveTextContent('No Data Available');
    expect(
      screen.getByText('Profit Per Hour:').parentElement
    ).toHaveTextContent('No Data Available');
  });

  it('renders negative profit values for both Net Profit (Per Forge) and Profit Per Hour', () => {
    const losingItem: ComputedForgeItem = {
      ...mixedForgeItem,
      ingredientsPrice: 220_000_000,
      sellOfferPrice: 200_000_000,
      instaSellPrice: 200_000_000,
      profit: -20_000_000,
    };

    renderModal(losingItem, {
      includeAuctionTax: false,
      sortBy: 'Profit Per Hour',
    });

    const netProfitRow = screen.getByText(
      'Net Profit (Per Forge):'
    ).parentElement!;
    expect(netProfitRow).toHaveTextContent('-20,000,000');

    const profitPerHourRow =
      screen.getByText('Profit Per Hour:').parentElement!;
    expect(profitPerHourRow).toHaveTextContent('-20,000,000');
  });
});

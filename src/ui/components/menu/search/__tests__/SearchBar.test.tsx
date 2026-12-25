import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { DataContext, type Data } from '../../../../context/useData';
import { FiltersContext, type Filters } from '../../../../context/useFilters';
import type { ForgeItem } from '../../../../types/forge';
import { defaultFilters } from '../../../../utils/filters';
import SearchBar from '../SearchBar';

const mockCatalog: ForgeItem[] = [
  {
    displayName: 'Refined Diamond',
    imageName: 'Refined_Diamond',
    apiName: 'REFINED_DIAMOND',
    whereToSell: 'bazaar',
    category: 'material',
    secondsToForge: 28800,
    ingredients: [
      {
        quantity: 2,
        item: { apiName: 'ENCHANTED_DIAMOND_BLOCK', whereToBuy: 'bazaar' },
      },
    ],
  },
  {
    displayName: 'Refined Mithril',
    imageName: 'Refined_Mithril',
    apiName: 'REFINED_MITHRIL',
    whereToSell: 'bazaar',
    category: 'material',
    secondsToForge: 21600,
    ingredients: [
      {
        quantity: 160,
        item: { apiName: 'ENCHANTED_MITHRIL', whereToBuy: 'bazaar' },
      },
    ],
  },
  {
    displayName: 'Mithril Drill SX-R226',
    imageName: 'Mithril_Drill_SX-R226',
    apiName: 'Mithril Drill SX-R226',
    whereToSell: 'auction',
    category: 'tool',
    secondsToForge: 2700,
    ingredients: [
      {
        quantity: 1,
        item: { apiName: 'REFINED_MITHRIL', whereToBuy: 'bazaar' },
      },
    ],
  },
];

const mockData: Data = {
  catalog: mockCatalog,
  bazaarPrices: {},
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

const Harness = () => {
  const [filters, setFilters] = useState<Filters>({
    ...defaultFilters,
    includeAuctionItems: false,
  });

  return (
    <DataContext.Provider value={mockData}>
      <FiltersContext.Provider value={{ filters, setFilters }}>
        <SearchBar />
      </FiltersContext.Provider>
    </DataContext.Provider>
  );
};

describe('SearchBar', () => {
  it('keeps other filtered options selectable after selecting an item', async () => {
    const user = userEvent.setup();
    render(<Harness />);

    const input = screen.getByRole('combobox', { name: 'Search forge items' });
    await user.click(input);

    // Filtered-out auction item should be disabled
    expect(
      screen.getByRole('option', { name: 'Mithril Drill SX-R226' })
    ).toHaveAttribute('aria-disabled', 'true');

    // Select Refined Diamond
    await user.click(screen.getByRole('option', { name: 'Refined Diamond' }));
    expect(input).toHaveValue('Refined Diamond');

    // Re-open dropdown and verify Refined Mithril is still selectable
    await user.click(screen.getByRole('button', { name: 'Open' }));
    const mithrilOption = screen.getByRole('option', {
      name: 'Refined Mithril',
    });
    expect(mithrilOption).not.toHaveAttribute('aria-disabled', 'true');

    await user.click(mithrilOption);
    expect(input).toHaveValue('Refined Mithril');
  });
});

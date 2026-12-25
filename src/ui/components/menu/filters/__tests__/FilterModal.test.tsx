import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FiltersContext, type Filters } from '../../../../context/useFilters';
import { defaultFilters } from '../../../../utils/filters';
import FilterModal from '../FilterModal';

const renderFilterModal = (
  filterOverrides: Partial<Filters> = {},
  filterOpen = true
) => {
  const filters: Filters = { ...defaultFilters, ...filterOverrides };
  const setFilters = vi.fn();
  const setFilterOpen = vi.fn();

  return {
    filters,
    setFilters,
    setFilterOpen,
    ...render(
      <FiltersContext.Provider value={{ filters, setFilters }}>
        <FilterModal filterOpen={filterOpen} setFilterOpen={setFilterOpen} />
      </FiltersContext.Provider>
    ),
  };
};

describe('FilterModal', () => {
  it('disables Gemstone and Reforge switches when Bazaar items are disabled', async () => {
    const user = userEvent.setup();
    renderFilterModal({
      includeBazaarItems: true,
      includeGemstones: true,
      includeReforges: true,
    });

    const bazaarSwitch = screen.getByRole('switch', {
      name: 'Bazaar Items',
    });
    const gemstoneSwitch = screen.getByRole('switch', {
      name: 'Gemstones',
    });
    const reforgeSwitch = screen.getByRole('switch', {
      name: 'Reforges',
    });

    expect(gemstoneSwitch).toBeEnabled();
    expect(reforgeSwitch).toBeEnabled();

    await user.click(bazaarSwitch);

    expect(bazaarSwitch).not.toBeChecked();
    expect(gemstoneSwitch).toBeDisabled();
    expect(reforgeSwitch).toBeDisabled();
  });

  it('toggles minimum forge time and saves selected value on Apply Filters', async () => {
    const user = userEvent.setup();
    const { filters, setFilters, setFilterOpen } = renderFilterModal({
      minForgeSeconds: 0,
    });

    const sixHourToggle = screen.getByRole('button', { name: '≥ 6h' });
    await user.click(sixHourToggle);
    expect(sixHourToggle).toHaveAttribute('aria-pressed', 'true');

    await user.click(screen.getByRole('button', { name: 'Apply Filters' }));

    expect(setFilters).toHaveBeenCalledTimes(1);
    const updater = setFilters.mock.calls[0][0] as (prev: Filters) => Filters;
    expect(updater(filters)).toEqual(
      expect.objectContaining({
        minForgeSeconds: 21600,
      })
    );
    expect(setFilterOpen).toHaveBeenCalledWith(false);
  });

  it('clears searchItem when applying filters', async () => {
    const user = userEvent.setup();
    const { filters, setFilters, setFilterOpen } = renderFilterModal({
      searchItem: 'Refined Diamond',
    });

    await user.click(screen.getByRole('button', { name: 'Apply Filters' }));

    expect(setFilters).toHaveBeenCalledTimes(1);
    const updater = setFilters.mock.calls[0][0] as (prev: Filters) => Filters;
    expect(updater(filters)).toEqual(
      expect.objectContaining({
        searchItem: null,
      })
    );
    expect(setFilterOpen).toHaveBeenCalledWith(false);
  });

  it('closes the modal when the close button is clicked', async () => {
    const user = userEvent.setup();
    const { setFilterOpen } = renderFilterModal();

    await user.click(screen.getByRole('button', { name: 'close filters' }));

    expect(setFilterOpen).toHaveBeenCalledWith(false);
  });

  it('resets draft filter values when Reset Filters is clicked', async () => {
    const user = userEvent.setup();
    const { filters, setFilters, setFilterOpen } = renderFilterModal({
      includeBazaarItems: false,
      includeGemstones: false,
      includeReforges: false,
      includeAuctionItems: false,
      includePets: false,
      includeTools: false,
      minForgeSeconds: 21600,
    });

    await user.click(screen.getByRole('button', { name: 'Reset Filters' }));
    await user.click(screen.getByRole('button', { name: 'Apply Filters' }));

    expect(setFilters).toHaveBeenCalledTimes(1);
    const updater = setFilters.mock.calls[0][0] as (prev: Filters) => Filters;
    expect(updater(filters)).toEqual(
      expect.objectContaining({
        includeBazaarItems: true,
        includeGemstones: true,
        includeReforges: true,
        includeAuctionItems: true,
        includePets: true,
        includeTools: true,
        minForgeSeconds: 0,
        searchItem: null,
      })
    );
    expect(setFilterOpen).toHaveBeenCalledWith(false);
  });
});

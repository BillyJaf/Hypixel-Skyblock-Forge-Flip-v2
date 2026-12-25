import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FiltersContext, type Filters } from '../../../../context/useFilters';
import { defaultFilters } from '../../../../utils/filters';
import SettingsModal from '../SettingsModal';

describe('SettingsModal', () => {
  it('does not set null when clicking an active toggle and applies updated settings on save', async () => {
    const user = userEvent.setup();
    const setFilters = vi.fn();
    const setSettingsOpen = vi.fn();

    render(
      <FiltersContext.Provider value={{ filters: defaultFilters, setFilters }}>
        <SettingsModal settingsOpen={true} setSettingsOpen={setSettingsOpen} />
      </FiltersContext.Provider>
    );

    const noTaxBtn = screen.getByRole('button', { name: 'No Tax' });
    const instaBuyBtn = screen.getByRole('button', { name: 'Insta Buy' });
    const instaSellBtn = screen.getByRole('button', { name: 'Insta Sell' });

    expect(noTaxBtn).toHaveAttribute('aria-pressed', 'true');
    expect(instaBuyBtn).toHaveAttribute('aria-pressed', 'true');
    expect(instaSellBtn).toHaveAttribute('aria-pressed', 'true');

    // Clicking active toggles should keep them selected (not null)
    await user.click(noTaxBtn);
    await user.click(instaBuyBtn);
    await user.click(instaSellBtn);

    expect(noTaxBtn).toHaveAttribute('aria-pressed', 'true');
    expect(instaBuyBtn).toHaveAttribute('aria-pressed', 'true');
    expect(instaSellBtn).toHaveAttribute('aria-pressed', 'true');

    // Change Bazaar tax, Auction tax, Buy From, and Sell To, then save
    await user.click(screen.getByRole('button', { name: '1.125%' }));
    await user.click(screen.getByRole('switch', { name: 'AH BIN Tax' }));
    await user.click(screen.getByRole('button', { name: 'Buy Order' }));
    await user.click(screen.getByRole('button', { name: 'Sell Offer' }));
    await user.click(screen.getByRole('button', { name: 'Apply Settings' }));

    expect(setFilters).toHaveBeenCalledTimes(1);
    const updater = setFilters.mock.calls[0][0] as (prev: Filters) => Filters;
    expect(updater(defaultFilters)).toEqual({
      ...defaultFilters,
      bazaarTaxRate: 0.01125,
      includeAuctionTax: true,
      buyFrom: 'Buy Order',
      sellTo: 'Sell Offer',
    });
    expect(setSettingsOpen).toHaveBeenCalledWith(false);
  });

  it('renders tax controls with info tooltips, omits Sort By, and closes on close button click', async () => {
    const user = userEvent.setup();
    const setFilters = vi.fn();
    const setSettingsOpen = vi.fn();

    render(
      <FiltersContext.Provider value={{ filters: defaultFilters, setFilters }}>
        <SettingsModal settingsOpen={true} setSettingsOpen={setSettingsOpen} />
      </FiltersContext.Provider>
    );

    expect(screen.queryByText('Sort By')).not.toBeInTheDocument();
    expect(
      screen.getByRole('switch', { name: 'Cole Quick Forge' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Cole Quick Forge info' })
    ).toBeInTheDocument();
    expect(screen.getByText('Bazaar Tax')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Bazaar tax info' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Auction tax info' })
    ).toBeInTheDocument();
    expect(screen.getByText('Buy From')).toBeInTheDocument();
    expect(screen.getByText('Sell To')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'close settings' }));
    expect(setSettingsOpen).toHaveBeenCalledWith(false);
  });
});

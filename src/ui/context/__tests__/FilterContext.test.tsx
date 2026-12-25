import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { defaultFilters } from '../../utils/filters';
import { FiltersProvider } from '../FilterContext';
import { useFilters } from '../useFilters';

const STORAGE_KEY = 'hypixel-forge-flip-filters-v1';

const FilterConsumer = () => {
  const { filters, setFilters } = useFilters();
  return (
    <div>
      <span data-testid="sortBy">{filters.sortBy}</span>
      <span data-testid="minForge">{filters.minForgeSeconds}</span>
      <span data-testid="quickForge">{filters.quickForgeLevel}</span>
      <span data-testid="searchItem">{filters.searchItem ?? 'null'}</span>
      <span data-testid="includeBazaar">
        {String(filters.includeBazaarItems)}
      </span>
      <button
        onClick={() =>
          setFilters((prev) => ({
            ...prev,
            sortBy: 'Profit Per Forge',
            minForgeSeconds: 3600,
            quickForgeLevel: 20,
            searchItem: 'Refined Diamond',
          }))
        }
      >
        Update
      </button>
    </div>
  );
};

describe('FilterContext', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('saves updated filters to localStorage without persisting searchItem', async () => {
    const user = userEvent.setup();

    render(
      <FiltersProvider>
        <FilterConsumer />
      </FiltersProvider>
    );

    await user.click(screen.getByRole('button', { name: 'Update' }));

    const stored = JSON.parse(
      window.localStorage.getItem(STORAGE_KEY) ?? '{}'
    ) as Record<string, unknown>;

    expect(stored.sortBy).toBe('Profit Per Forge');
    expect(stored.minForgeSeconds).toBe(3600);
    expect(stored.quickForgeLevel).toBe(20);
    expect(stored).not.toHaveProperty('searchItem');
    expect(screen.getByTestId('searchItem')).toHaveTextContent(
      'Refined Diamond'
    );
  });

  it('restores saved filters from localStorage on mount', () => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...defaultFilters,
        sortBy: 'Profit Per Forge',
        minForgeSeconds: 21600,
        includeBazaarItems: false,
      })
    );

    render(
      <FiltersProvider>
        <FilterConsumer />
      </FiltersProvider>
    );

    expect(screen.getByTestId('sortBy')).toHaveTextContent('Profit Per Forge');
    expect(screen.getByTestId('minForge')).toHaveTextContent('21600');
    expect(screen.getByTestId('includeBazaar')).toHaveTextContent('false');
    expect(screen.getByTestId('searchItem')).toHaveTextContent('null');
  });

  it('falls back to defaultFilters when stored JSON is corrupted', () => {
    window.localStorage.setItem(STORAGE_KEY, '{not valid json');

    render(
      <FiltersProvider>
        <FilterConsumer />
      </FiltersProvider>
    );

    expect(screen.getByTestId('sortBy')).toHaveTextContent(
      defaultFilters.sortBy
    );
    expect(screen.getByTestId('minForge')).toHaveTextContent(
      String(defaultFilters.minForgeSeconds)
    );
    expect(screen.getByTestId('quickForge')).toHaveTextContent(
      String(defaultFilters.quickForgeLevel)
    );
    expect(screen.getByTestId('includeBazaar')).toHaveTextContent(
      String(defaultFilters.includeBazaarItems)
    );
  });
});

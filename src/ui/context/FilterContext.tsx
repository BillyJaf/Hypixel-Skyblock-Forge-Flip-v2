import { useEffect, useMemo, useState } from 'react';
import { defaultFilters, sanitizeFilters } from '../utils/filters';
import { FiltersContext, type FilterForm, type Filters } from './useFilters';

export type { FilterForm, Filters };

const STORAGE_KEY = 'hypixel-forge-flip-filters-v1';

const loadStoredFilters = (): Filters => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return defaultFilters;
    }
    const parsed: unknown = JSON.parse(raw);
    return sanitizeFilters(parsed);
  } catch {
    return defaultFilters;
  }
};

export const FiltersProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [filters, setFilters] = useState<Filters>(loadStoredFilters);

  useEffect(() => {
    try {
      const { searchItem, ...persisted } = filters;
      void searchItem;
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage errors (e.g., private browsing quota)
    }
  }, [filters]);

  const contextValue = useMemo(() => ({ filters, setFilters }), [filters]);

  return (
    <FiltersContext.Provider value={contextValue}>
      {children}
    </FiltersContext.Provider>
  );
};

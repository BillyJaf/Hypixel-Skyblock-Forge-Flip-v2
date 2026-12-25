import { Autocomplete, TextField } from '@mui/material';
import React, { useMemo } from 'react';
import { useData } from '../../../context/useData';
import { useFilters } from '../../../context/useFilters';
import { applyFilters } from '../../../utils/filters';

const searchBarStyle = {
  width: '100%',
  bgcolor: 'background.paper',
  borderRadius: 1,
};

const searchBarTextStyle = {
  '& .MuiOutlinedInput-input': {
    color: 'text.primary',
  },
  '& .MuiOutlinedInput-input::placeholder': {
    color: 'text.primary',
    opacity: 0.7,
  },
};

const SearchBar: React.FC = () => {
  const { catalog } = useData();
  const { filters, setFilters } = useFilters();

  const allDisplayNames = useMemo(
    () => catalog.map((item) => item.displayName),
    [catalog]
  );
  const filteredDisplayNameSet = useMemo(() => {
    const filteredItems = applyFilters(catalog, {
      ...filters,
      searchItem: null,
    });
    return new Set(filteredItems.map((item) => item.displayName));
  }, [catalog, filters]);

  return (
    <Autocomplete
      disablePortal
      size="small"
      options={allDisplayNames}
      getOptionDisabled={(option) => !filteredDisplayNameSet.has(option)}
      sx={searchBarStyle}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder="Item Search"
          sx={searchBarTextStyle}
          slotProps={{
            htmlInput: {
              ...params.inputProps,
              'aria-label': 'Search forge items',
            },
          }}
        />
      )}
      onChange={(_, searchItem) => {
        setFilters((prev) => ({ ...prev, searchItem }));
      }}
      value={filters.searchItem}
    />
  );
};

export default SearchBar;

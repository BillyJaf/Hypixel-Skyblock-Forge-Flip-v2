import React, { useMemo, useState } from 'react';
import ItemCard from './ItemCard';
import ItemBreakdownModal from './ItemBreakdownModal';
import SortToggle from '../menu/settings/SortToggle';
import { Box, Button, Typography } from '@mui/material';
import FilterListOffIcon from '@mui/icons-material/FilterListOff';
import { useFilters } from '../../context/useFilters';
import { applyFilters, resetItemFilters } from '../../utils/filters';
import { useData } from '../../context/useData';
import { computeForgeItems } from '../../utils/prices';

const itemControlsBar = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 1.5,
  width: '100%',
  px: { xs: 2, sm: 3, md: 4 },
  pt: { xs: 2, sm: 3 },
};

const itemCardDisplayGrid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
  gap: 3,
  width: '100%',
  px: { xs: 2, sm: 3, md: 4 },
  pt: 2,
  pb: { xs: 2, sm: 3, md: 4 },
};

const itemCardDisplaySingle = {
  display: 'flex',
  flex: 1,
  width: '100%',
  justifyContent: 'center',
  alignItems: 'center',
  px: { xs: 2, sm: 3, md: 4 },
  pt: 2,
  pb: { xs: 2, sm: 3, md: 4 },
};

const ItemDisplay: React.FC = () => {
  const { filters, setFilters } = useFilters();
  const {
    catalog,
    bazaarPrices,
    bazaarLoaded,
    bazaarStatus,
    auctionLbins,
    auctionLoaded,
    auctionStatus,
  } = useData();
  const [selectedItemName, setSelectedItemName] = useState<string | null>(null);

  const isBazaarSettled = bazaarLoaded || bazaarStatus === 'error';
  const isAuctionSettled = auctionLoaded || auctionStatus === 'error';

  const itemsWithProfits = useMemo(
    () =>
      computeForgeItems(
        catalog,
        bazaarPrices,
        auctionLbins,
        filters,
        isBazaarSettled,
        isAuctionSettled
      ),
    [
      catalog,
      bazaarPrices,
      auctionLbins,
      filters,
      isBazaarSettled,
      isAuctionSettled,
    ]
  );
  const filteredItems = useMemo(
    () => applyFilters(itemsWithProfits, filters),
    [itemsWithProfits, filters]
  );
  const selectedItem = useMemo(
    () =>
      itemsWithProfits.find((i) => i.displayName === selectedItemName) ?? null,
    [itemsWithProfits, selectedItemName]
  );

  if (filteredItems.length === 0) {
    return (
      <Box
        sx={{
          ...itemCardDisplaySingle,
          flexDirection: 'column',
          textAlign: 'center',
          gap: 2,
        }}
      >
        <FilterListOffIcon sx={{ fontSize: 48, color: 'text.secondary' }} />
        <Typography variant="h6" color="text.primary">
          No forge items match your current filters
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Try enabling Bazaar or Auction items, lowering the minimum forge time,
          or clearing your search.
        </Typography>
        <Button
          variant="contained"
          onClick={() => setFilters(resetItemFilters)}
        >
          Reset Filters
        </Button>
      </Box>
    );
  }

  return (
    <>
      <Box sx={itemControlsBar}>
        <Typography variant="body2" color="text.secondary">
          {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2" color="text.secondary">
            Sort:
          </Typography>
          <SortToggle
            sortBy={filters.sortBy}
            setSortBy={(sortBy) => setFilters((prev) => ({ ...prev, sortBy }))}
          />
        </Box>
      </Box>
      <Box
        sx={
          filteredItems.length > 1 ? itemCardDisplayGrid : itemCardDisplaySingle
        }
      >
        {filteredItems.map((forgeItem) => (
          <Box
            key={`${forgeItem.displayName}-Card`}
            sx={
              filteredItems.length === 1
                ? { width: '100%', maxWidth: 420 }
                : { width: '100%', height: '100%' }
            }
          >
            <ItemCard
              forgeItem={forgeItem}
              onSelect={() => setSelectedItemName(forgeItem.displayName)}
            />
          </Box>
        ))}
      </Box>
      <ItemBreakdownModal
        forgeItem={selectedItem}
        onClose={() => setSelectedItemName(null)}
      />
    </>
  );
};

export default ItemDisplay;

import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import {
  Button,
  Divider,
  IconButton,
  Modal,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import BazaarFilters from './BazaarFilters';
import { useFilters } from '../../../context/useFilters';
import { resetItemFilters } from '../../../utils/filters';
import AuctionFilters from './AuctionFilters';

const MIN_FORGE_TIME_OPTIONS = [
  { label: 'Any', value: 0 },
  { label: '≥ 10m', value: 600 },
  { label: '≥ 1h', value: 3600 },
  { label: '≥ 6h', value: 21600 },
  { label: '≥ 12h', value: 43200 },
] as const;

const mainBoxStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { xs: 'calc(100vw - 32px)', sm: 480 },
  maxHeight: '90vh',
  overflowY: 'auto',
  border: '2px solid black',
  boxShadow: 24,
  p: 3,
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
  alignItems: 'center',
  borderRadius: 5,
  outline: 'none',
  color: 'text.primary',
  bgcolor: 'background.paper',
};

const headerBoxStyle = {
  fontSize: 20,
  fontWeight: 600,
  pb: 1,
  borderBottom: '1px solid grey',
  width: '100%',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

interface FilterOpen {
  filterOpen: boolean;
  setFilterOpen: (filterOpen: boolean) => void;
}

const FilterModal: React.FC<FilterOpen> = ({
  filterOpen,
  setFilterOpen,
}: FilterOpen) => {
  const { filters, setFilters } = useFilters();

  const [includeBazaarItems, setIncludeBazaarItems] = useState<boolean>(
    filters.includeBazaarItems
  );
  const [includeGemstones, setIncludeGemstones] = useState<boolean>(
    filters.includeGemstones
  );
  const [includeReforges, setIncludeReforges] = useState<boolean>(
    filters.includeReforges
  );
  const [includeAuctionItems, setIncludeAuctionItems] = useState<boolean>(
    filters.includeAuctionItems
  );
  const [includePets, setIncludePets] = useState<boolean>(filters.includePets);
  const [includeTools, setIncludeTools] = useState<boolean>(
    filters.includeTools
  );
  const [minForgeSeconds, setMinForgeSeconds] = useState<number>(
    filters.minForgeSeconds
  );

  const handleResetFilters = () => {
    const reset = resetItemFilters(filters);
    setIncludeBazaarItems(reset.includeBazaarItems);
    setIncludeGemstones(reset.includeGemstones);
    setIncludeReforges(reset.includeReforges);
    setIncludeAuctionItems(reset.includeAuctionItems);
    setIncludePets(reset.includePets);
    setIncludeTools(reset.includeTools);
    setMinForgeSeconds(reset.minForgeSeconds);
  };

  const applyFilters = (
    <Stack direction="row" spacing={1.5}>
      <Button variant="outlined" onClick={handleResetFilters}>
        Reset Filters
      </Button>
      <Button
        variant="contained"
        onClick={() => {
          setFilters((prev) => ({
            ...prev,
            includeBazaarItems,
            includeGemstones,
            includeReforges,
            includeAuctionItems,
            includePets,
            includeTools,
            minForgeSeconds,
            searchItem: null,
          }));
          setFilterOpen(false);
        }}
      >
        Apply Filters
      </Button>
    </Stack>
  );

  return (
    <Modal open={filterOpen} onClose={() => setFilterOpen(false)}>
      <Box
        role="dialog"
        aria-modal="true"
        aria-labelledby="filter-modal-title"
        sx={mainBoxStyle}
      >
        <Box sx={headerBoxStyle}>
          <Box sx={{ width: 32 }} aria-hidden="true" />
          <Typography variant="h6" component="div" id="filter-modal-title">
            Filter Items
          </Typography>
          <IconButton
            aria-label="close filters"
            onClick={() => setFilterOpen(false)}
            size="small"
          >
            <CloseIcon />
          </IconButton>
        </Box>
        <Box
          sx={{
            width: '100%',
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr auto 1fr' },
            gap: 2,
          }}
        >
          <BazaarFilters
            includeBazaarItems={includeBazaarItems}
            setIncludeBazaarItems={setIncludeBazaarItems}
            includeGemstones={includeGemstones}
            setIncludeGemstones={setIncludeGemstones}
            includeReforges={includeReforges}
            setIncludeReforges={setIncludeReforges}
          />
          <Divider
            orientation="vertical"
            flexItem
            sx={{ display: { xs: 'none', sm: 'block' } }}
          />
          <AuctionFilters
            includeAuctionItems={includeAuctionItems}
            setIncludeAuctionItems={setIncludeAuctionItems}
            includePets={includePets}
            setIncludePets={setIncludePets}
            includeTools={includeTools}
            setIncludeTools={setIncludeTools}
          />
        </Box>
        <Box sx={{ width: '100%' }}>
          <Typography variant="body2" sx={{ mb: 1 }}>
            Minimum Forge Time
          </Typography>
          <ToggleButtonGroup
            exclusive
            fullWidth
            size="small"
            value={minForgeSeconds}
            onChange={(_, value: number | null) => {
              if (value !== null) {
                setMinForgeSeconds(value);
              }
            }}
            aria-label="minimum forge time"
          >
            {MIN_FORGE_TIME_OPTIONS.map((option) => (
              <ToggleButton key={option.value} value={option.value}>
                {option.label}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </Box>
        {applyFilters}
      </Box>
    </Modal>
  );
};

export default FilterModal;

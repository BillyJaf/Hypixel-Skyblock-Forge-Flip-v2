import React from 'react';
import { ToggleButton, ToggleButtonGroup } from '@mui/material';
import type { SortBy } from '../../../types/sort';

interface SortToggleProps {
  sortBy: SortBy;
  setSortBy: (sortBy: SortBy) => void;
  size?: 'small' | 'medium';
}

const SortToggle: React.FC<SortToggleProps> = ({
  sortBy,
  setSortBy,
  size = 'small',
}: SortToggleProps) => {
  return (
    <ToggleButtonGroup
      color="primary"
      size={size}
      value={sortBy}
      exclusive
      onChange={(_, value: SortBy | null) => {
        if (value !== null) setSortBy(value);
      }}
      aria-label="Sort by"
    >
      <ToggleButton value="Profit Per Hour" sx={{ whiteSpace: 'nowrap' }}>
        Profit Per Hour
      </ToggleButton>
      <ToggleButton value="Profit Per Forge" sx={{ whiteSpace: 'nowrap' }}>
        Profit Per Forge
      </ToggleButton>
    </ToggleButtonGroup>
  );
};

export default SortToggle;

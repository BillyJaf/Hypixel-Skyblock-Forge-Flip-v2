import React from 'react';
import { FormControlLabel, FormGroup, Switch } from '@mui/material';

interface BazaarFilterToggles {
  includeBazaarItems: boolean;
  setIncludeBazaarItems: (includeBazaarItems: boolean) => void;
  includeGemstones: boolean;
  setIncludeGemstones: (includeGemstones: boolean) => void;
  includeReforges: boolean;
  setIncludeReforges: (includeReforges: boolean) => void;
}

const BazaarFilters: React.FC<BazaarFilterToggles> = ({
  includeBazaarItems,
  setIncludeBazaarItems,
  includeGemstones,
  setIncludeGemstones,
  includeReforges,
  setIncludeReforges,
}: BazaarFilterToggles) => {
  const toggleIncludeBazaarItems = (
    <FormControlLabel
      control={
        <Switch
          checked={includeBazaarItems}
          onChange={(_, checked) => setIncludeBazaarItems(checked)}
        />
      }
      label="Bazaar Items"
    />
  );

  const toggleIncludeGemstones = (
    <FormControlLabel
      disabled={!includeBazaarItems}
      sx={{ pl: 2 }}
      control={
        <Switch
          checked={includeGemstones}
          onChange={(_, checked) => setIncludeGemstones(checked)}
        />
      }
      label="Gemstones"
    />
  );

  const toggleIncludeReforges = (
    <FormControlLabel
      disabled={!includeBazaarItems}
      sx={{ pl: 2 }}
      control={
        <Switch
          checked={includeReforges}
          onChange={(_, checked) => setIncludeReforges(checked)}
        />
      }
      label="Reforges"
    />
  );

  return (
    <FormGroup>
      {toggleIncludeBazaarItems}
      {toggleIncludeGemstones}
      {toggleIncludeReforges}
    </FormGroup>
  );
};

export default BazaarFilters;

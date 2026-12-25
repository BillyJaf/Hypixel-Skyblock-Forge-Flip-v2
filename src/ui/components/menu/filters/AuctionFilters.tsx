import React from 'react';
import { FormControlLabel, FormGroup, Switch } from '@mui/material';

interface AuctionFilterToggles {
  includeAuctionItems: boolean;
  setIncludeAuctionItems: (includeAuctionItems: boolean) => void;
  includePets: boolean;
  setIncludePets: (includePets: boolean) => void;
  includeTools: boolean;
  setIncludeTools: (includeTools: boolean) => void;
}

const AuctionFilters: React.FC<AuctionFilterToggles> = ({
  includeAuctionItems,
  setIncludeAuctionItems,
  includePets,
  setIncludePets,
  includeTools,
  setIncludeTools,
}: AuctionFilterToggles) => {
  const toggleIncludeAuctionItems = (
    <FormControlLabel
      control={
        <Switch
          checked={includeAuctionItems}
          onChange={(_, checked) => setIncludeAuctionItems(checked)}
        />
      }
      label="Auction Items"
    />
  );

  const toggleIncludePets = (
    <FormControlLabel
      disabled={!includeAuctionItems}
      sx={{ pl: 2 }}
      control={
        <Switch
          checked={includePets}
          onChange={(_, checked) => setIncludePets(checked)}
        />
      }
      label="Pets"
    />
  );

  const toggleIncludeTools = (
    <FormControlLabel
      disabled={!includeAuctionItems}
      sx={{ pl: 2 }}
      control={
        <Switch
          checked={includeTools}
          onChange={(_, checked) => setIncludeTools(checked)}
        />
      }
      label="Tools"
    />
  );

  return (
    <FormGroup>
      {toggleIncludeAuctionItems}
      {toggleIncludePets}
      {toggleIncludeTools}
    </FormGroup>
  );
};

export default AuctionFilters;

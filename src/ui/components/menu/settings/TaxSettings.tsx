import React from 'react';
import {
  Box,
  FormControlLabel,
  IconButton,
  Switch,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
  Typography,
} from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import type { BazaarTaxRate } from '../../../types/sort';

interface TaxSettingsProps {
  bazaarTaxRate: BazaarTaxRate;
  setBazaarTaxRate: (bazaarTaxRate: BazaarTaxRate) => void;
  includeAuctionTax: boolean;
  setIncludeAuctionTax: (includeAuctionTax: boolean) => void;
}

const BAZAAR_TAX_TOOLTIP =
  "Only applied when selling Bazaar items. Base rate is 1.25%, reduced to 1.125% or 1% via Elizabeth's Bazaar Flipper account upgrade.";

const AUCTION_TAX_TOOLTIP =
  'Only applied when selling AH BIN items: tiered listing fee (1% < 10M, 2% 10M–100M, 2.5% ≥ 100M) plus 1% claim tax on sales over 1M.';

const TaxSettings: React.FC<TaxSettingsProps> = ({
  bazaarTaxRate,
  setBazaarTaxRate,
  includeAuctionTax,
  setIncludeAuctionTax,
}: TaxSettingsProps) => {
  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <FormControlLabel
          control={
            <Switch
              checked={includeAuctionTax}
              onChange={(_, checked) => setIncludeAuctionTax(checked)}
            />
          }
          label="AH BIN Tax"
          sx={{ mr: 0 }}
        />
        <Tooltip title={AUCTION_TAX_TOOLTIP} arrow>
          <IconButton
            size="small"
            aria-label="Auction tax info"
            sx={{ p: 0.25, color: 'text.secondary' }}
          >
            <InfoOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>

      <Box sx={{ width: '100%' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
          <Typography variant="body2">Bazaar Tax</Typography>
          <Tooltip title={BAZAAR_TAX_TOOLTIP} arrow>
            <IconButton
              size="small"
              aria-label="Bazaar tax info"
              sx={{ p: 0.25, color: 'text.secondary' }}
            >
              <InfoOutlinedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
        <ToggleButtonGroup
          color="primary"
          value={bazaarTaxRate}
          exclusive
          onChange={(_, value: BazaarTaxRate | null) => {
            if (value !== null) {
              setBazaarTaxRate(value);
            }
          }}
          aria-label="Bazaar tax rate"
          size="small"
          sx={{ width: '100%' }}
        >
          <ToggleButton value={0} sx={{ width: '100%', whiteSpace: 'nowrap' }}>
            No Tax
          </ToggleButton>
          <ToggleButton value={0.01} sx={{ width: '100%' }}>
            1%
          </ToggleButton>
          <ToggleButton value={0.01125} sx={{ width: '100%' }}>
            1.125%
          </ToggleButton>
          <ToggleButton value={0.0125} sx={{ width: '100%' }}>
            1.25%
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>
    </Box>
  );
};

export default TaxSettings;

import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Button, IconButton, Modal } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useFilters } from '../../../context/useFilters';
import type { BazaarTaxRate, BuyFrom, SellTo } from '../../../types/sort';
import BuyFromToggle from './BuyFromToggle';
import SellToToggle from './SellToToggle';
import TimeFilters from './TimeFilters';
import TaxSettings from './TaxSettings';

const mainBoxStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { xs: 'calc(100vw - 32px)', sm: 460 },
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

interface SettingsOpen {
  settingsOpen: boolean;
  setSettingsOpen: (settingsOpen: boolean) => void;
}

const SettingsModal: React.FC<SettingsOpen> = ({
  settingsOpen,
  setSettingsOpen,
}: SettingsOpen) => {
  const { filters, setFilters } = useFilters();

  const [quickForgeLevel, setQuickForgeLevel] = useState<number>(
    filters.quickForgeLevel
  );
  const [coleQuickForge, setColeQuickForge] = useState<boolean>(
    filters.coleQuickForge
  );
  const [bazaarTaxRate, setBazaarTaxRate] = useState<BazaarTaxRate>(
    filters.bazaarTaxRate
  );
  const [includeAuctionTax, setIncludeAuctionTax] = useState<boolean>(
    filters.includeAuctionTax
  );
  const [buyFrom, setBuyFrom] = useState<BuyFrom>(filters.buyFrom);
  const [sellTo, setSellTo] = useState<SellTo>(filters.sellTo);

  const applySettings = (
    <Button
      variant="contained"
      onClick={() => {
        setFilters((prev) => ({
          ...prev,
          quickForgeLevel,
          coleQuickForge,
          bazaarTaxRate,
          includeAuctionTax,
          buyFrom,
          sellTo,
        }));
        setSettingsOpen(false);
      }}
    >
      Apply Settings
    </Button>
  );

  return (
    <Modal open={settingsOpen} onClose={() => setSettingsOpen(false)}>
      <Box
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-modal-title"
        sx={mainBoxStyle}
      >
        <Box sx={headerBoxStyle}>
          <Box sx={{ width: 32 }} aria-hidden="true" />
          <Typography variant="h6" component="div" id="settings-modal-title">
            Settings
          </Typography>
          <IconButton
            aria-label="close settings"
            onClick={() => setSettingsOpen(false)}
            size="small"
          >
            <CloseIcon />
          </IconButton>
        </Box>
        <TimeFilters
          quickForgeLevel={quickForgeLevel}
          setQuickForgeLevel={setQuickForgeLevel}
          coleQuickForge={coleQuickForge}
          setColeQuickForge={setColeQuickForge}
        />
        <TaxSettings
          bazaarTaxRate={bazaarTaxRate}
          setBazaarTaxRate={setBazaarTaxRate}
          includeAuctionTax={includeAuctionTax}
          setIncludeAuctionTax={setIncludeAuctionTax}
        />
        <Box sx={{ width: '100%' }}>
          <Typography variant="body2" sx={{ mb: 1 }}>
            Buy From
          </Typography>
          <BuyFromToggle buyFrom={buyFrom} setBuyFrom={setBuyFrom} />
        </Box>
        <Box sx={{ width: '100%' }}>
          <Typography variant="body2" sx={{ mb: 1 }}>
            Sell To
          </Typography>
          <SellToToggle sellTo={sellTo} setSellTo={setSellTo} />
        </Box>
        {applySettings}
      </Box>
    </Modal>
  );
};

export default SettingsModal;

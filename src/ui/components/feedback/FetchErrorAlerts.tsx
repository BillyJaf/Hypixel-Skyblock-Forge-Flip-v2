import React, { useEffect, useState } from 'react';
import { Alert, Button, IconButton, Snackbar, Stack } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useData } from '../../context/useData';

interface ErrorAlertItem {
  key: string;
  market: string;
  message: string;
  onRetry: () => Promise<void>;
  onDismiss: () => void;
}

const FetchErrorAlerts: React.FC = () => {
  const {
    bazaarStatus,
    bazaarError,
    bazaarLoaded,
    refetchBazaar,
    auctionStatus,
    auctionError,
    auctionLoaded,
    refetchAuction,
  } = useData();

  const [dismissed, setDismissed] = useState<{
    bazaar: boolean;
    auction: boolean;
  }>({ bazaar: false, auction: false });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset dismissal when status leaves 'error'
    setDismissed((prev) => {
      const nextBazaar = bazaarStatus !== 'error' ? false : prev.bazaar;
      const nextAuction = auctionStatus !== 'error' ? false : prev.auction;
      if (nextBazaar === prev.bazaar && nextAuction === prev.auction) {
        return prev;
      }
      return { bazaar: nextBazaar, auction: nextAuction };
    });
  }, [bazaarStatus, auctionStatus]);

  const alerts: ErrorAlertItem[] = [];

  if (bazaarStatus === 'error' && bazaarError && !dismissed.bazaar) {
    alerts.push({
      key: 'bazaar-error',
      market: 'bazaar',
      message: bazaarLoaded
        ? `Bazaar refresh failed (${bazaarError}). Showing previously loaded data.`
        : `Failed to load Bazaar prices: ${bazaarError}`,
      onRetry: async () => {
        setDismissed((prev) => ({ ...prev, bazaar: false }));
        await refetchBazaar();
      },
      onDismiss: () => setDismissed((prev) => ({ ...prev, bazaar: true })),
    });
  }

  if (auctionStatus === 'error' && auctionError && !dismissed.auction) {
    alerts.push({
      key: 'auction-error',
      market: 'auction',
      message: auctionLoaded
        ? `Auction refresh failed (${auctionError}). Showing previously loaded data.`
        : `Failed to load Auction prices: ${auctionError}`,
      onRetry: async () => {
        setDismissed((prev) => ({ ...prev, auction: false }));
        await refetchAuction();
      },
      onDismiss: () => setDismissed((prev) => ({ ...prev, auction: true })),
    });
  }

  return (
    <Snackbar
      open={alerts.length > 0}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    >
      <Stack spacing={1} sx={{ width: '100%', maxWidth: 600 }}>
        {alerts.map((alert) => (
          <Alert
            key={alert.key}
            severity="error"
            variant="filled"
            action={
              <Stack direction="row" spacing={0.5} alignItems="center">
                <Button
                  aria-label={`retry ${alert.market}`}
                  color="inherit"
                  size="small"
                  onClick={() => void alert.onRetry()}
                >
                  Retry
                </Button>
                <IconButton
                  aria-label={`dismiss ${alert.market} error`}
                  color="inherit"
                  size="small"
                  onClick={alert.onDismiss}
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
              </Stack>
            }
          >
            {alert.message}
          </Alert>
        ))}
      </Stack>
    </Snackbar>
  );
};

export default FetchErrorAlerts;

import React from 'react';
import { Box, CircularProgress, IconButton, Tooltip } from '@mui/material';
import type { AuctionProgress, FetchStatus } from '../../../context/useData';

interface RefetchButtonProps {
  label: string;
  ariaLabel: string;
  status: FetchStatus;
  lastUpdated: number | null;
  progress?: AuctionProgress | null;
  icon: React.ReactNode;
  onRefetch: () => Promise<void>;
}

const getTooltipTitle = (
  label: string,
  status: FetchStatus,
  lastUpdated: number | null,
  progress?: AuctionProgress | null
): string => {
  if (status === 'loading') {
    if (progress) {
      return `${label} (${progress.loaded}/${progress.total} pages)`;
    }
    return `${label}...`;
  }
  if (status === 'error') {
    if (lastUpdated !== null) {
      return `${label} (Failed to refresh; last updated: ${new Date(lastUpdated).toLocaleTimeString()})`;
    }
    return `${label} (Failed to fetch; click to retry)`;
  }
  if (lastUpdated !== null) {
    return `${label} (Last updated: ${new Date(lastUpdated).toLocaleTimeString()})`;
  }
  return label;
};

const RefetchButton: React.FC<RefetchButtonProps> = ({
  label,
  ariaLabel,
  status,
  lastUpdated,
  progress,
  icon,
  onRefetch,
}) => {
  const isLoading = status === 'loading';
  const tooltipTitle = getTooltipTitle(label, status, lastUpdated, progress);

  return (
    <Tooltip title={tooltipTitle}>
      <span>
        <IconButton
          size="large"
          color={status === 'error' ? 'error' : 'inherit'}
          aria-label={ariaLabel}
          sx={{
            mr: { xs: 0, sm: 1 },
            width: 48,
            height: 48,
          }}
          onClick={() => void onRefetch()}
          disabled={isLoading}
        >
          {isLoading ? (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <CircularProgress
                size={24}
                thickness={4}
                color="inherit"
                sx={{
                  display: 'block',
                }}
              />
            </Box>
          ) : (
            icon
          )}
        </IconButton>
      </span>
    </Tooltip>
  );
};

export default RefetchButton;

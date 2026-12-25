import StorefrontIcon from '@mui/icons-material/Storefront';
import React from 'react';
import { useAuctionProgress, useData } from '../../../context/useData';
import RefetchButton from './RefetchButton';

const RefetchAuction: React.FC = () => {
  const { auctionStatus, auctionLastUpdated, refetchAuction } = useData();
  const auctionProgress = useAuctionProgress();

  return (
    <RefetchButton
      label="Refetch Auction Items"
      ariaLabel="refetch auction"
      status={auctionStatus}
      lastUpdated={auctionLastUpdated}
      progress={auctionProgress}
      icon={<StorefrontIcon />}
      onRefetch={refetchAuction}
    />
  );
};

export default RefetchAuction;

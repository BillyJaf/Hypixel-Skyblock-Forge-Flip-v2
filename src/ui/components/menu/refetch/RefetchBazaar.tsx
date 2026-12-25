import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import React from 'react';
import { useData } from '../../../context/useData';
import RefetchButton from './RefetchButton';

const RefetchBazaar: React.FC = () => {
  const { bazaarStatus, bazaarLastUpdated, refetchBazaar } = useData();

  return (
    <RefetchButton
      label="Refetch Bazaar Items"
      ariaLabel="refetch bazaar"
      status={bazaarStatus}
      lastUpdated={bazaarLastUpdated}
      icon={<ShoppingCartIcon />}
      onRefetch={refetchBazaar}
    />
  );
};

export default RefetchBazaar;

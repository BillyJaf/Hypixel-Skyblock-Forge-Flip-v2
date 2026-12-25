import React from 'react';
import { Box, Typography } from '@mui/material';

interface ItemCardDataProps {
  title: string;
  data: string;
  valueColor?: string;
}

const ItemCardData: React.FC<ItemCardDataProps> = ({
  title,
  data,
  valueColor = 'text.primary',
}: ItemCardDataProps) => {
  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 1,
      }}
    >
      <Typography component="div" variant="body2" color="text.secondary">
        {title}
      </Typography>
      <Typography
        component="div"
        variant="body2"
        fontWeight={500}
        color={valueColor}
        sx={{ textAlign: 'right' }}
      >
        {data}
      </Typography>
    </Box>
  );
};

export default ItemCardData;

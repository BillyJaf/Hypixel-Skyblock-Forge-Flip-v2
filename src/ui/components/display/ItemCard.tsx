import React from 'react';
import { Box, Chip, Typography } from '@mui/material';
import type { ComputedForgeItem } from '../../types/forge';
import ItemCardData from './ItemCardData';
import { useFilters, type Filters } from '../../context/useFilters';
import { timeVisualiser } from '../../utils/time';
import { formatPriceField } from '../../utils/format';

const itemCardMainBoxStyle = {
  width: '100%',
  height: '100%',
  minHeight: 240,
  border: '2px solid black',
  boxShadow: 24,
  p: 2.5,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 1,
  borderRadius: 5,
  color: 'text.primary',
  bgcolor: 'background.paper',
  cursor: 'pointer',
  transition: 'border-color 0.15s ease, transform 0.15s ease',
  '&:hover, &:focus-visible': {
    borderColor: 'primary.main',
    transform: 'translateY(-2px)',
  },
  '&:focus-visible': {
    outline: '2px solid',
    outlineColor: 'primary.main',
    outlineOffset: 2,
  },
};

const itemCardHeaderBoxStyle = {
  fontSize: 20,
  fontWeight: 600,
  pb: 1,
  borderBottom: '1px solid grey',
  width: '100%',
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  gap: 1.5,
};

interface ItemCardProps {
  forgeItem: ComputedForgeItem;
  onSelect: () => void;
}

const ItemCard: React.FC<ItemCardProps> = ({
  forgeItem,
  onSelect,
}: ItemCardProps) => {
  const { filters } = useFilters();

  const ingredientsPrice = readableIngredientPrice(forgeItem);
  const productPrice = readableItemPrice(forgeItem, filters);
  const itemTime = timeVisualiser(
    forgeItem.secondsToForge,
    filters.quickForgeLevel,
    filters.coleQuickForge
  );
  const profitData = readableProfit(forgeItem);
  const sellProduct =
    forgeItem.whereToSell === 'bazaar'
      ? `Product ${filters.sellTo}:`
      : `Product LBIN:`;

  const profitColor =
    forgeItem.profit === null
      ? 'text.primary'
      : forgeItem.profit > 0
        ? 'success.main'
        : forgeItem.profit < 0
          ? 'error.main'
          : 'text.primary';

  const hasBazaarIngredient = forgeItem.ingredients.some(
    (ingredient) => ingredient.item.whereToBuy === 'bazaar'
  );
  const ingredientsTitle = hasBazaarIngredient
    ? `Ingredients ${filters.buyFrom}:`
    : 'Ingredients Cost:';
  const hasSellTax =
    forgeItem.whereToSell === 'bazaar'
      ? filters.bazaarTaxRate > 0
      : filters.includeAuctionTax;
  const profitTitle = hasSellTax
    ? `${filters.sortBy} (After Tax):`
    : `${filters.sortBy}:`;

  const marketLabel = forgeItem.whereToSell === 'bazaar' ? 'BZ' : 'AH';
  const marketColor = forgeItem.whereToSell === 'bazaar' ? 'info' : 'warning';

  return (
    <Box
      sx={itemCardMainBoxStyle}
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect();
        }
      }}
    >
      <Box sx={itemCardHeaderBoxStyle}>
        <img
          src={`/items/${forgeItem.imageName}.webp`}
          alt={forgeItem.displayName}
          width={36}
          height={36}
          loading="lazy"
          style={{ objectFit: 'contain', flexShrink: 0 }}
        />
        <Typography
          variant="h6"
          component="div"
          sx={{ flexGrow: 1, minWidth: 0, fontSize: '1.05rem' }}
        >
          {forgeItem.displayName}
        </Typography>
        <Chip
          size="small"
          label={marketLabel}
          color={marketColor}
          variant="outlined"
          sx={{ flexShrink: 0 }}
        />
      </Box>
      <ItemCardData title={'Time To Forge:'} data={itemTime} />
      <ItemCardData title={ingredientsTitle} data={ingredientsPrice} />
      <ItemCardData title={sellProduct} data={productPrice} />
      <ItemCardData
        title={profitTitle}
        data={profitData}
        valueColor={profitColor}
      />
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ alignSelf: 'flex-end', pt: 0.5 }}
      >
        Click for ingredients
      </Typography>
    </Box>
  );
};

export default ItemCard;

const hasUnfetchedIngredient = (forgeItem: ComputedForgeItem): boolean =>
  forgeItem.ingredients.some((ingredient) => !ingredient.dataIsFetched);

const readableProfit = (forgeItem: ComputedForgeItem): string =>
  formatPriceField(
    forgeItem.profit,
    forgeItem.dataIsFetched && !hasUnfetchedIngredient(forgeItem),
    true
  );

const readableItemPrice = (
  forgeItem: ComputedForgeItem,
  filters: Filters
): string => {
  const price =
    filters.sellTo === 'Sell Offer'
      ? forgeItem.sellOfferPrice
      : forgeItem.instaSellPrice;
  return formatPriceField(price, forgeItem.dataIsFetched, true);
};

const readableIngredientPrice = (forgeItem: ComputedForgeItem): string =>
  formatPriceField(
    forgeItem.ingredientsPrice,
    !hasUnfetchedIngredient(forgeItem),
    true
  );

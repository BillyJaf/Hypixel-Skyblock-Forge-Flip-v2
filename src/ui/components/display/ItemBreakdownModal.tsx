import React from 'react';
import {
  Box,
  Chip,
  IconButton,
  Modal,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import type { ComputedForgeItem } from '../../types/forge';
import { useFilters } from '../../context/useFilters';
import { timeVisualiser } from '../../utils/time';
import {
  formatCoins,
  formatIngredientName,
  formatMarketLabel,
  formatPriceField,
} from '../../utils/format';
import { getAuctionBinTaxAmount } from '../../utils/prices';

const modalBoxStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { xs: 'calc(100vw - 32px)', sm: 560 },
  maxHeight: '90vh',
  overflowY: 'auto',
  border: '2px solid black',
  boxShadow: 24,
  p: { xs: 2, sm: 3 },
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
  borderRadius: 5,
  outline: 'none',
  color: 'text.primary',
  bgcolor: 'background.paper',
};

interface ItemBreakdownModalProps {
  forgeItem: ComputedForgeItem | null;
  onClose: () => void;
}

const ItemBreakdownModal: React.FC<ItemBreakdownModalProps> = ({
  forgeItem,
  onClose,
}) => {
  const { filters } = useFilters();

  if (!forgeItem) {
    return null;
  }

  const itemTime = timeVisualiser(
    forgeItem.secondsToForge,
    filters.quickForgeLevel,
    filters.coleQuickForge
  );

  const sellPrice =
    filters.sellTo === 'Sell Offer'
      ? forgeItem.sellOfferPrice
      : forgeItem.instaSellPrice;
  const sellLabel =
    forgeItem.whereToSell === 'bazaar'
      ? `Product (${filters.sellTo})`
      : 'Product (LBIN)';

  const hasBazaarIngredient = forgeItem.ingredients.some(
    (ing) => ing.item.whereToBuy === 'bazaar'
  );
  const totalIngredientsLabel = hasBazaarIngredient
    ? `Total Ingredients (${filters.buyFrom}):`
    : 'Total Ingredients:';
  const hasUnfetched = forgeItem.ingredients.some((ing) => !ing.dataIsFetched);
  const isAllLoaded = forgeItem.dataIsFetched && !hasUnfetched;

  const isTaxEnabled =
    forgeItem.whereToSell === 'bazaar'
      ? filters.bazaarTaxRate > 0
      : forgeItem.whereToSell === 'auction'
        ? filters.includeAuctionTax
        : false;
  const rawTaxAmount =
    sellPrice === null
      ? 0
      : forgeItem.whereToSell === 'bazaar'
        ? sellPrice * filters.bazaarTaxRate
        : forgeItem.whereToSell === 'auction'
          ? getAuctionBinTaxAmount(sellPrice)
          : 0;
  const taxRate =
    sellPrice !== null && sellPrice > 0 ? rawTaxAmount / sellPrice : 0;
  const taxAmount = isTaxEnabled && sellPrice !== null ? rawTaxAmount : null;
  const taxRateLabel = `${Number((taxRate * 100).toFixed(3))}%`;
  const taxSourceLabel =
    forgeItem.whereToSell === 'bazaar'
      ? 'Bazaar'
      : forgeItem.whereToSell === 'auction'
        ? 'AH BIN'
        : 'Market';

  const netSellPrice = sellPrice !== null ? sellPrice - (taxAmount ?? 0) : null;
  const netProfitPerForge =
    netSellPrice !== null && forgeItem.ingredientsPrice !== null
      ? netSellPrice - forgeItem.ingredientsPrice
      : null;

  const getProfitColor = (value: number | null) =>
    value === null
      ? 'text.primary'
      : value > 0
        ? 'success.main'
        : value < 0
          ? 'error.main'
          : 'text.primary';

  const profitColor = getProfitColor(forgeItem.profit);
  const netProfitPerForgeColor = getProfitColor(netProfitPerForge);

  return (
    <Modal open={Boolean(forgeItem)} onClose={onClose}>
      <Box
        role="dialog"
        aria-modal="true"
        aria-labelledby="item-breakdown-title"
        sx={modalBoxStyle}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            pb: 1,
            borderBottom: '1px solid grey',
          }}
        >
          <img
            src={`/items/${forgeItem.imageName}.webp`}
            alt={forgeItem.displayName}
            width={40}
            height={40}
            style={{ objectFit: 'contain', flexShrink: 0 }}
          />
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Typography
              id="item-breakdown-title"
              variant="h6"
              component="div"
              sx={{ lineHeight: 1.2 }}
            >
              {forgeItem.displayName}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Forge Time: {itemTime}
            </Typography>
          </Box>
          <Chip
            size="small"
            label={formatMarketLabel(forgeItem.whereToSell)}
            color={forgeItem.whereToSell === 'bazaar' ? 'info' : 'warning'}
            variant="outlined"
          />
          <IconButton
            aria-label="close breakdown"
            onClick={onClose}
            size="small"
          >
            <CloseIcon />
          </IconButton>
        </Box>

        <TableContainer>
          <Table size="small" aria-label="ingredient cost breakdown">
            <TableHead>
              <TableRow>
                <TableCell>Ingredient</TableCell>
                <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                  Qty
                </TableCell>
                <TableCell align="center">Source</TableCell>
                <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                  Per Unit
                </TableCell>
                <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                  Subtotal
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {forgeItem.ingredients.map((ingredient, index) => {
                const unitPrice =
                  filters.buyFrom === 'Buy Order'
                    ? ingredient.buyOrderPrice
                    : ingredient.instaBuyPrice;
                const subtotal =
                  unitPrice !== null ? unitPrice * ingredient.quantity : null;

                return (
                  <TableRow key={`${ingredient.item.apiName}-${index}`}>
                    <TableCell>
                      {formatIngredientName(ingredient.item)}
                    </TableCell>
                    <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                      {ingredient.quantity.toLocaleString()}
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        size="small"
                        label={formatMarketLabel(ingredient.item.whereToBuy)}
                        color={
                          ingredient.item.whereToBuy === 'bazaar'
                            ? 'info'
                            : ingredient.item.whereToBuy === 'auction'
                              ? 'warning'
                              : 'default'
                        }
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                      {unitPrice !== null
                        ? formatCoins(unitPrice)
                        : ingredient.dataIsFetched
                          ? 'N/A'
                          : 'Loading...'}
                    </TableCell>
                    <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                      {subtotal !== null
                        ? formatCoins(subtotal)
                        : ingredient.dataIsFetched
                          ? 'N/A'
                          : 'Loading...'}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="body2" color="text.secondary">
              {totalIngredientsLabel}
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatPriceField(forgeItem.ingredientsPrice, !hasUnfetched)}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="body2" color="text.secondary">
              {sellLabel}:
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatPriceField(sellPrice, forgeItem.dataIsFetched)}
            </Typography>
          </Box>
          {isTaxEnabled && taxAmount !== null && (
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" color="text.secondary">
                Market Tax ({taxRateLabel} {taxSourceLabel}):
              </Typography>
              <Typography variant="body2" fontWeight={500} color="error.main">
                {taxAmount > 0 ? `-${formatCoins(taxAmount)}` : formatCoins(0)}
              </Typography>
            </Box>
          )}
          {filters.sortBy === 'Profit Per Hour' && (
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" color="text.secondary">
                Net Profit (Per Forge):
              </Typography>
              <Typography
                variant="body2"
                fontWeight={500}
                color={netProfitPerForgeColor}
              >
                {formatPriceField(netProfitPerForge, isAllLoaded)}
              </Typography>
            </Box>
          )}
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="body2" color="text.secondary">
              {filters.sortBy}:
            </Typography>
            <Typography variant="body2" fontWeight={600} color={profitColor}>
              {formatPriceField(forgeItem.profit, isAllLoaded)}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Modal>
  );
};

export default ItemBreakdownModal;

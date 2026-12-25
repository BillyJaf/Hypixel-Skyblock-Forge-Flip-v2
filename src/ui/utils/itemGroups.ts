import { forgeableItems } from './forgeableItems';

export const forgeablePetSet: Set<string> = new Set(
  forgeableItems
    .filter((item) => item.category === 'pet')
    .map((item) => item.displayName)
);

const forgeableAuctionItems: string[] = forgeableItems
  .filter((item) => item.whereToSell === 'auction')
  .map((item) => item.displayName);

const forgeAuctionIngredients: string[] = forgeableItems
  .flatMap((item) => item.ingredients)
  .filter((ingredient) => ingredient.item.whereToBuy === 'auction')
  .map((ingredient) => ingredient.item.apiName);

export const trackedAuctionItems: Set<string> = new Set([
  ...forgeableAuctionItems,
  ...forgeAuctionIngredients,
]);

/** What a market can choose about this widget. */
export interface ItemsWithoutPicturesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ITEMS_WITHOUT_PICTURES_DEFAULTS: ItemsWithoutPicturesOptions = {
  title: 'Items without pictures',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readItemsWithoutPicturesOptions(
  options: Partial<ItemsWithoutPicturesOptions> = {},
): ItemsWithoutPicturesOptions {
  const chosen = { ...ITEMS_WITHOUT_PICTURES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

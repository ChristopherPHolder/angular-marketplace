/** What a market can choose about this widget. */
export interface ItemsLeftOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const ITEMS_LEFT_DEFAULTS: ItemsLeftOptions = {
  title: 'Review progress',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readItemsLeftOptions(
  options: Partial<ItemsLeftOptions> = {},
): ItemsLeftOptions {
  return { ...ITEMS_LEFT_DEFAULTS, ...options };
}

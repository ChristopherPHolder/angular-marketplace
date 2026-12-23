/** What a market can choose about this widget. */
export interface ItemsDivertedOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const ITEMS_DIVERTED_DEFAULTS: ItemsDivertedOptions = {
  title: 'Items on their second life',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readItemsDivertedOptions(
  options: Partial<ItemsDivertedOptions> = {},
): ItemsDivertedOptions {
  return { ...ITEMS_DIVERTED_DEFAULTS, ...options };
}

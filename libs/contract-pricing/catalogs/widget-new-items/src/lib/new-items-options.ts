/** What a market can choose about this widget. */
export interface NewItemsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEW_ITEMS_DEFAULTS: NewItemsOptions = {
  title: 'Catalog drafts',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNewItemsOptions(
  options: Partial<NewItemsOptions> = {},
): NewItemsOptions {
  const chosen = { ...NEW_ITEMS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

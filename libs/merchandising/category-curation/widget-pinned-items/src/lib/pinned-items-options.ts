/** What a market can choose about this widget. */
export interface PinnedItemsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PINNED_ITEMS_DEFAULTS: PinnedItemsOptions = {
  title: 'Pinned to the top',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPinnedItemsOptions(
  options: Partial<PinnedItemsOptions> = {},
): PinnedItemsOptions {
  const chosen = { ...PINNED_ITEMS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

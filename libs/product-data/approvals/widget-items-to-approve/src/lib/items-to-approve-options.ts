/** What a market can choose about this widget. */
export interface ItemsToApproveOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ITEMS_TO_APPROVE_DEFAULTS: ItemsToApproveOptions = {
  title: 'Items to approve',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readItemsToApproveOptions(
  options: Partial<ItemsToApproveOptions> = {},
): ItemsToApproveOptions {
  const chosen = { ...ITEMS_TO_APPROVE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

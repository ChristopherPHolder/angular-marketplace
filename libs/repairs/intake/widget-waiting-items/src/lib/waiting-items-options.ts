/** What a market can choose about this widget. */
export interface WaitingItemsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WAITING_ITEMS_DEFAULTS: WaitingItemsOptions = {
  title: 'Waiting to be looked at',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWaitingItemsOptions(
  options: Partial<WaitingItemsOptions> = {},
): WaitingItemsOptions {
  const chosen = { ...WAITING_ITEMS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

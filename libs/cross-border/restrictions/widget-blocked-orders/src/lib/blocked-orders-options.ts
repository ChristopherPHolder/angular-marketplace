/** What a market can choose about this widget. */
export interface BlockedOrdersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BLOCKED_ORDERS_DEFAULTS: BlockedOrdersOptions = {
  title: 'Blocked categories',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBlockedOrdersOptions(
  options: Partial<BlockedOrdersOptions> = {},
): BlockedOrdersOptions {
  const chosen = { ...BLOCKED_ORDERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

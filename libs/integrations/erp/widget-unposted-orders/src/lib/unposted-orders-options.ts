/** What a market can choose about this widget. */
export interface UnpostedOrdersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNPOSTED_ORDERS_DEFAULTS: UnpostedOrdersOptions = {
  title: 'Unposted orders',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnpostedOrdersOptions(
  options: Partial<UnpostedOrdersOptions> = {},
): UnpostedOrdersOptions {
  const chosen = { ...UNPOSTED_ORDERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

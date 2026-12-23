/** What a market can choose about this widget. */
export interface UnconfirmedOrdersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNCONFIRMED_ORDERS_DEFAULTS: UnconfirmedOrdersOptions = {
  title: 'Orders to confirm',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnconfirmedOrdersOptions(
  options: Partial<UnconfirmedOrdersOptions> = {},
): UnconfirmedOrdersOptions {
  const chosen = { ...UNCONFIRMED_ORDERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

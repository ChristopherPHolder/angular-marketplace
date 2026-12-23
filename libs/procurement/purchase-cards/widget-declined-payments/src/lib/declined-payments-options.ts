/** What a market can choose about this widget. */
export interface DeclinedPaymentsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DECLINED_PAYMENTS_DEFAULTS: DeclinedPaymentsOptions = {
  title: 'Declined payments',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDeclinedPaymentsOptions(
  options: Partial<DeclinedPaymentsOptions> = {},
): DeclinedPaymentsOptions {
  const chosen = { ...DECLINED_PAYMENTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

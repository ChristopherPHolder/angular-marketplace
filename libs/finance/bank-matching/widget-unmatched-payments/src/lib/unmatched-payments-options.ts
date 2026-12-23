/** What a market can choose about this widget. */
export interface UnmatchedPaymentsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNMATCHED_PAYMENTS_DEFAULTS: UnmatchedPaymentsOptions = {
  title: 'Payments to match',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnmatchedPaymentsOptions(
  options: Partial<UnmatchedPaymentsOptions> = {},
): UnmatchedPaymentsOptions {
  const chosen = { ...UNMATCHED_PAYMENTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

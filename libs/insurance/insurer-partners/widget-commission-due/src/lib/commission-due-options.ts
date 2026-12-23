/** What a market can choose about this widget. */
export interface CommissionDueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const COMMISSION_DUE_DEFAULTS: CommissionDueOptions = {
  title: 'Commission due',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCommissionDueOptions(
  options: Partial<CommissionDueOptions> = {},
): CommissionDueOptions {
  const chosen = { ...COMMISSION_DUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

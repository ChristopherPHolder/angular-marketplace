/** What a market can choose about this widget. */
export interface CommittedAmountOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const COMMITTED_AMOUNT_DEFAULTS: CommittedAmountOptions = {
  title: 'Committed by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCommittedAmountOptions(
  options: Partial<CommittedAmountOptions> = {},
): CommittedAmountOptions {
  const chosen = { ...COMMITTED_AMOUNT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

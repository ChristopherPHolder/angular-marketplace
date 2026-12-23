/** What a market can choose about this widget. */
export interface UnpaidWorkOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNPAID_WORK_DEFAULTS: UnpaidWorkOptions = {
  title: 'Contracts in review',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnpaidWorkOptions(
  options: Partial<UnpaidWorkOptions> = {},
): UnpaidWorkOptions {
  const chosen = { ...UNPAID_WORK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

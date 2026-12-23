/** What a market can choose about this widget. */
export interface UnpaidFeesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNPAID_FEES_DEFAULTS: UnpaidFeesOptions = {
  title: 'Unpaid fees',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnpaidFeesOptions(
  options: Partial<UnpaidFeesOptions> = {},
): UnpaidFeesOptions {
  const chosen = { ...UNPAID_FEES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

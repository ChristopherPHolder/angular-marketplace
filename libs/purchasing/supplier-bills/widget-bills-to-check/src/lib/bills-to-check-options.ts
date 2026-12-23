/** What a market can choose about this widget. */
export interface BillsToCheckOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BILLS_TO_CHECK_DEFAULTS: BillsToCheckOptions = {
  title: 'Bills to check',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBillsToCheckOptions(
  options: Partial<BillsToCheckOptions> = {},
): BillsToCheckOptions {
  const chosen = { ...BILLS_TO_CHECK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

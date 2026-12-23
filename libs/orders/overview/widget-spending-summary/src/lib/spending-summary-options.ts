/** What a market can choose about this widget. */
export interface SpendingSummaryOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SPENDING_SUMMARY_DEFAULTS: SpendingSummaryOptions = {
  title: 'What you spent lately',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readSpendingSummaryOptions(
  options: Partial<SpendingSummaryOptions> = {},
): SpendingSummaryOptions {
  return { ...SPENDING_SUMMARY_DEFAULTS, ...options };
}

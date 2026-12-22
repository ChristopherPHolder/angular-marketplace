/** What a market can choose about this widget. */
export interface BagSummaryOptions {
  readonly title: string;
  readonly button: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const BAG_SUMMARY_DEFAULTS: BagSummaryOptions = {
  title: 'Your bag',
  button: 'Go to checkout',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readBagSummaryOptions(
  options: Partial<BagSummaryOptions> = {},
): BagSummaryOptions {
  return { ...BAG_SUMMARY_DEFAULTS, ...options };
}

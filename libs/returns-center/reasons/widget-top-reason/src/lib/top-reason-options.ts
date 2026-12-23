/** What a market can choose about this widget. */
export interface TopReasonOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const TOP_REASON_DEFAULTS: TopReasonOptions = {
  title: 'Top reasons',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readTopReasonOptions(
  options: Partial<TopReasonOptions> = {},
): TopReasonOptions {
  return { ...TOP_REASON_DEFAULTS, ...options };
}

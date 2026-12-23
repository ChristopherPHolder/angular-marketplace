/** What a market can choose about this widget. */
export interface RecognisedThisMonthOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const RECOGNISED_THIS_MONTH_DEFAULTS: RecognisedThisMonthOptions = {
  title: 'Recognised so far',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readRecognisedThisMonthOptions(
  options: Partial<RecognisedThisMonthOptions> = {},
): RecognisedThisMonthOptions {
  return { ...RECOGNISED_THIS_MONTH_DEFAULTS, ...options };
}

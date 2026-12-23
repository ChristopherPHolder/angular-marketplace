/** What a market can choose about this widget. */
export interface TalkToSalesOptions {
  readonly heading: string;
  readonly text: string;
  /** What people can say they need. */
  readonly needs: readonly string[];
  readonly thanks: string;
}

export const TALK_TO_SALES_DEFAULTS: TalkToSalesOptions = {
  heading: 'Tell us what you have in mind',
  text: 'One person from us reads this and calls you within one working day. No list, no newsletter.',
  needs: [
    'Bringing in many listings at once',
    'Connecting our own systems',
    'Selling in several countries',
    'A market of our own',
    'Not sure yet',
  ],
  thanks: 'We have it. Somebody calls you within one working day.',
};

/** Fills the gaps. */
export function readTalkToSalesOptions(
  options: Partial<TalkToSalesOptions> = {},
): TalkToSalesOptions {
  return { ...TALK_TO_SALES_DEFAULTS, ...options };
}

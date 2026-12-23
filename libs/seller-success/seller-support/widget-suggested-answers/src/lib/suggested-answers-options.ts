/** One line in the studio. */
export interface SuggestedAnswersTopic {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface SuggestedAnswersOptions {
  readonly title: string;
  readonly topics: readonly SuggestedAnswersTopic[];
}

export const SUGGESTED_ANSWERS_DEFAULTS: SuggestedAnswersOptions = {
  title: 'Before you write',
  topics: [
    {
      title: 'When is money paid out?',
      text: 'Two days after the order is delivered.',
    },
    {
      title: 'Can I change a price?',
      text: 'Yes, until somebody has bought it.',
    },
    {
      title: 'What if a buyer does not pay?',
      text: 'The order is cancelled after three days.',
    },
  ],
};

/** Fills the gaps. */
export function readSuggestedAnswersOptions(
  options: Partial<SuggestedAnswersOptions> = {},
): SuggestedAnswersOptions {
  return { ...SUGGESTED_ANSWERS_DEFAULTS, ...options };
}

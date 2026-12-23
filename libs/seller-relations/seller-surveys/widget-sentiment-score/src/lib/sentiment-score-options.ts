/** One line in the studio. */
export interface SentimentScorePart {
  readonly name: string;
  readonly share: number;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface SentimentScoreOptions {
  readonly title: string;
  readonly parts: readonly SentimentScorePart[];
}

export const SENTIMENT_SCORE_DEFAULTS: SentimentScoreOptions = {
  title: 'Seller sentiment',
  parts: [
    {
      name: 'Fees',
      share: 54,
      text: 'Fair, but hard to predict',
    },
    {
      name: 'Support',
      share: 81,
      text: 'Quick and friendly',
    },
    {
      name: 'Tools',
      share: 68,
      text: 'Good, the bulk editor less so',
    },
    {
      name: 'Trust',
      share: 77,
      text: 'Disputes are decided fairly',
    },
  ],
};

/** Fills the gaps. */
export function readSentimentScoreOptions(
  options: Partial<SentimentScoreOptions> = {},
): SentimentScoreOptions {
  return { ...SENTIMENT_SCORE_DEFAULTS, ...options };
}

/** One line in the studio. */
export interface VisibilityTipsTopic {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface VisibilityTipsOptions {
  readonly title: string;
  readonly topics: readonly VisibilityTipsTopic[];
}

export const VISIBILITY_TIPS_DEFAULTS: VisibilityTipsOptions = {
  title: 'Be seen more often',
  topics: [
    {
      title: 'Show it from every side',
      text: 'Listings with six pictures or more are opened twice as often.',
    },
    {
      title: 'Say what it is first',
      text: 'People read the first five words of a title. Colours and praise can wait.',
    },
    {
      title: 'Fill in the details',
      text: 'Whoever filters by size only finds you when you say the size.',
    },
    {
      title: 'Answer quickly',
      text: 'Sellers who answer within a few hours stand higher up.',
    },
    {
      title: 'Keep prices close to others',
      text: 'A look at the price guide takes a minute.',
    },
  ],
};

/** Fills the gaps. */
export function readVisibilityTipsOptions(
  options: Partial<VisibilityTipsOptions> = {},
): VisibilityTipsOptions {
  return { ...VISIBILITY_TIPS_DEFAULTS, ...options };
}

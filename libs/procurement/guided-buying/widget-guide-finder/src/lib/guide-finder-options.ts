/** One line in the studio. */
export interface GuideFinderStep {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface GuideFinderOptions {
  readonly title: string;
  readonly steps: readonly GuideFinderStep[];
}

export const GUIDE_FINDER_DEFAULTS: GuideFinderOptions = {
  title: 'How to find the right way to buy',
  steps: [
    {
      title: 'Say what you need',
      text: 'In your own words, or pick a category.',
    },
    {
      title: 'Take what is agreed',
      text: 'Catalog items come with their price.',
    },
    {
      title: 'Ask for the rest',
      text: 'A request goes to a buyer.',
    },
  ],
};

/** Fills the gaps. */
export function readGuideFinderOptions(
  options: Partial<GuideFinderOptions> = {},
): GuideFinderOptions {
  return { ...GUIDE_FINDER_DEFAULTS, ...options };
}

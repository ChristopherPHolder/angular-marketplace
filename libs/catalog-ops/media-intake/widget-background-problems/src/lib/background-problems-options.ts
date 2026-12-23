/** One line in the studio. */
export interface BackgroundProblemsThing {
  readonly name: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface BackgroundProblemsOptions {
  readonly title: string;
  readonly rows: readonly BackgroundProblemsThing[];
}

export const BACKGROUND_PROBLEMS_DEFAULTS: BackgroundProblemsOptions = {
  title: 'A good product picture',
  rows: [
    {
      name: 'Plain background',
      text: 'White or very light',
    },
    {
      name: 'Whole product',
      text: 'With a little room around',
    },
    {
      name: 'Sharp',
      text: 'At least 1200 pixels on the long side',
    },
  ],
};

/** Fills the gaps. */
export function readBackgroundProblemsOptions(
  options: Partial<BackgroundProblemsOptions> = {},
): BackgroundProblemsOptions {
  return { ...BACKGROUND_PROBLEMS_DEFAULTS, ...options };
}

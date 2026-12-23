/** One line in the studio. */
export interface MedianActionTimeFact {
  readonly name: string;
  readonly value: string;
  readonly note: string;
}

/** What a market can choose about this widget. */
export interface MedianActionTimeOptions {
  readonly title: string;
  readonly facts: readonly MedianActionTimeFact[];
}

export const MEDIAN_ACTION_TIME_DEFAULTS: MedianActionTimeOptions = {
  title: 'Time to act',
  facts: [
    {
      name: 'Illegal goods',
      value: '9 hours',
      note: 'Half are faster',
    },
    {
      name: 'Hate speech',
      value: '3 hours',
      note: 'Screened first',
    },
    {
      name: 'Intellectual property',
      value: '2 days',
      note: 'Rights are checked',
    },
  ],
};

/** Fills the gaps. */
export function readMedianActionTimeOptions(
  options: Partial<MedianActionTimeOptions> = {},
): MedianActionTimeOptions {
  return { ...MEDIAN_ACTION_TIME_DEFAULTS, ...options };
}

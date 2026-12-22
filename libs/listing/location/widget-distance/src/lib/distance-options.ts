/** Something people may type in. */
export interface DistanceExample {
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface DistanceOptions {
  readonly title: string;
  readonly attribute: string;
  readonly question: string;
  readonly examples: readonly DistanceExample[];
  readonly whenEmpty: 'hide' | 'say';
}

export const DISTANCE_DEFAULTS: DistanceOptions = {
  title: 'Does it come to you?',
  attribute: 'delivers-to',
  question: 'Your town or postcode',
  examples: [
    {
      text: 'Northford',
    },
    {
      text: '48220',
    },
    {
      text: 'Lower Quay',
    },
  ],
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readDistanceOptions(
  options: Partial<DistanceOptions> = {},
): DistanceOptions {
  return { ...DISTANCE_DEFAULTS, ...options };
}

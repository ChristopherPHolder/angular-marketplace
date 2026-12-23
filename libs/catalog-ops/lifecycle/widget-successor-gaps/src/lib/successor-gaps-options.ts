/** One line in the studio. */
export interface SuccessorGapsThing {
  readonly name: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface SuccessorGapsOptions {
  readonly title: string;
  readonly rows: readonly SuccessorGapsThing[];
}

export const SUCCESSOR_GAPS_DEFAULTS: SuccessorGapsOptions = {
  title: 'Before an item is retired',
  rows: [
    {
      name: 'Name a successor',
      text: 'If there is one',
    },
    {
      name: 'Move the reviews',
      text: 'Where it is the same product',
    },
    {
      name: 'Redirect links',
      text: 'From the old page',
    },
  ],
};

/** Fills the gaps. */
export function readSuccessorGapsOptions(
  options: Partial<SuccessorGapsOptions> = {},
): SuccessorGapsOptions {
  return { ...SUCCESSOR_GAPS_DEFAULTS, ...options };
}

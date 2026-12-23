/** One line in the studio. */
export interface SetBuilderPart {
  readonly group: string;
  readonly name: string;
  readonly price: number;
}

/** What a market can choose about this widget. */
export interface SetBuilderOptions {
  readonly title: string;
  readonly parts: readonly SetBuilderPart[];
}

export const SET_BUILDER_DEFAULTS: SetBuilderOptions = {
  title: 'Make it a set',
  parts: [
    {
      group: 'Cover',
      name: 'None',
      price: 0,
    },
    {
      group: 'Cover',
      name: 'Weatherproof',
      price: 45,
    },
    {
      group: 'Spare parts',
      name: 'None',
      price: 0,
    },
    {
      group: 'Spare parts',
      name: 'Starter pack',
      price: 30,
    },
    {
      group: 'Help',
      name: 'None',
      price: 0,
    },
    {
      group: 'Help',
      name: 'Set up at your place',
      price: 70,
    },
  ],
};

/** Fills the gaps. */
export function readSetBuilderOptions(
  options: Partial<SetBuilderOptions> = {},
): SetBuilderOptions {
  return { ...SET_BUILDER_DEFAULTS, ...options };
}

/** One line in the studio. */
export interface FigureRowFact {
  readonly name: string;
  readonly value: string;
  readonly note: string;
}

/** What a market can choose about this widget. */
export interface FigureRowOptions {
  readonly title: string;
  readonly facts: readonly FigureRowFact[];
}

export const FIGURE_ROW_DEFAULTS: FigureRowOptions = {
  title: 'In numbers',
  facts: [
    {
      name: 'Sellers',
      value: '1,200',
      note: 'From all over the region',
    },
    {
      name: 'Orders a week',
      value: '3,400',
      note: 'And rising',
    },
    {
      name: 'Countries',
      value: '9',
      note: 'We deliver to',
    },
  ],
};

/** Fills the gaps. */
export function readFigureRowOptions(
  options: Partial<FigureRowOptions> = {},
): FigureRowOptions {
  return { ...FIGURE_ROW_DEFAULTS, ...options };
}

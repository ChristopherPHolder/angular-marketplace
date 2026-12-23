/** One line in the studio. */
export interface QueryCostPart {
  readonly name: string;
  readonly share: number;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface QueryCostOptions {
  readonly title: string;
  readonly parts: readonly QueryCostPart[];
}

export const QUERY_COST_DEFAULTS: QueryCostOptions = {
  title: 'Query cost',
  parts: [
    {
      name: 'Time span',
      share: 80,
      text: 'A year of data',
    },
    {
      name: 'Number of columns',
      share: 45,
      text: 'Nine columns',
    },
    {
      name: 'Grouping',
      share: 60,
      text: 'By two fields',
    },
  ],
};

/** Fills the gaps. */
export function readQueryCostOptions(
  options: Partial<QueryCostOptions> = {},
): QueryCostOptions {
  return { ...QUERY_COST_DEFAULTS, ...options };
}

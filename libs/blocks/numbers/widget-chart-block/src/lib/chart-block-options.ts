/** One line in the studio. */
export interface ChartBlockPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface ChartBlockOptions {
  readonly title: string;
  readonly rows: readonly ChartBlockPoint[];
}

export const CHART_BLOCK_DEFAULTS: ChartBlockOptions = {
  title: 'How we have grown',
  rows: [
    {
      label: '2022',
      value: 420,
    },
    {
      label: '2023',
      value: 910,
    },
    {
      label: '2024',
      value: 1700,
    },
    {
      label: '2025',
      value: 2600,
    },
  ],
};

/** Fills the gaps. */
export function readChartBlockOptions(
  options: Partial<ChartBlockOptions> = {},
): ChartBlockOptions {
  return { ...CHART_BLOCK_DEFAULTS, ...options };
}

/** One line in the studio. */
export interface NextThresholdRecord {
  readonly from: number;
  readonly rate: number;
  readonly name: string;
}

/** What a market can choose about this widget. */
export interface NextThresholdOptions {
  readonly title: string;
  readonly rows: readonly NextThresholdRecord[];
}

export const NEXT_THRESHOLD_DEFAULTS: NextThresholdOptions = {
  title: 'Commission steps',
  rows: [
    {
      from: 0,
      rate: 2,
      name: 'Base',
    },
    {
      from: 80,
      rate: 4,
      name: 'Good',
    },
    {
      from: 100,
      rate: 6,
      name: 'Target',
    },
    {
      from: 120,
      rate: 9,
      name: 'Beyond',
    },
  ],
};

/** Fills the gaps. */
export function readNextThresholdOptions(
  options: Partial<NextThresholdOptions> = {},
): NextThresholdOptions {
  return { ...NEXT_THRESHOLD_DEFAULTS, ...options };
}

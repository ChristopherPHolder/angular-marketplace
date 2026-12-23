/** One line in the studio. */
export interface SlowestJobPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface SlowestJobOptions {
  readonly title: string;
  readonly rows: readonly SlowestJobPoint[];
}

export const SLOWEST_JOB_DEFAULTS: SlowestJobOptions = {
  title: 'Slowest jobs',
  rows: [
    {
      label: 'Full catalogue import',
      value: 47,
    },
    {
      label: 'Order history',
      value: 22,
    },
    {
      label: 'Stock levels',
      value: 6,
    },
    {
      label: 'Price list',
      value: 3,
    },
  ],
};

/** Fills the gaps. */
export function readSlowestJobOptions(
  options: Partial<SlowestJobOptions> = {},
): SlowestJobOptions {
  return { ...SLOWEST_JOB_DEFAULTS, ...options };
}

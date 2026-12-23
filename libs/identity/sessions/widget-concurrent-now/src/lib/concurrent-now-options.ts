/** One line in the studio. */
export interface ConcurrentNowPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface ConcurrentNowOptions {
  readonly title: string;
  readonly rows: readonly ConcurrentNowPoint[];
}

export const CONCURRENT_NOW_DEFAULTS: ConcurrentNowOptions = {
  title: 'Signed in at once',
  rows: [
    {
      label: '06:00',
      value: 85,
    },
    {
      label: '09:00',
      value: 940,
    },
    {
      label: '12:00',
      value: 1120,
    },
    {
      label: '15:00',
      value: 1010,
    },
    {
      label: '18:00',
      value: 640,
    },
  ],
};

/** Fills the gaps. */
export function readConcurrentNowOptions(
  options: Partial<ConcurrentNowOptions> = {},
): ConcurrentNowOptions {
  return { ...CONCURRENT_NOW_DEFAULTS, ...options };
}

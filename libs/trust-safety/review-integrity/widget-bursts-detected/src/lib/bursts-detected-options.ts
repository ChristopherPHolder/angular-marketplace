/** One line in the studio. */
export interface BurstsDetectedPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface BurstsDetectedOptions {
  readonly title: string;
  readonly rows: readonly BurstsDetectedPoint[];
}

export const BURSTS_DETECTED_DEFAULTS: BurstsDetectedOptions = {
  title: 'Review bursts',
  rows: [
    {
      label: 'Monday',
      value: 12,
    },
    {
      label: 'Tuesday',
      value: 9,
    },
    {
      label: 'Wednesday',
      value: 48,
    },
    {
      label: 'Thursday',
      value: 15,
    },
    {
      label: 'Friday',
      value: 11,
    },
  ],
};

/** Fills the gaps. */
export function readBurstsDetectedOptions(
  options: Partial<BurstsDetectedOptions> = {},
): BurstsDetectedOptions {
  return { ...BURSTS_DETECTED_DEFAULTS, ...options };
}

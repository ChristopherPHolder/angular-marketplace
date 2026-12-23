/** One line in the studio. */
export interface ExposurePoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface ExposureOptions {
  readonly title: string;
  readonly rows: readonly ExposurePoint[];
}

export const EXPOSURE_DEFAULTS: ExposureOptions = {
  title: 'Largest exposure',
  rows: [
    {
      label: 'Open disputes',
      value: 48200,
    },
    {
      label: 'Pre-orders',
      value: 31500,
    },
    {
      label: 'Long delivery times',
      value: 12800,
    },
  ],
};

/** Fills the gaps. */
export function readExposureOptions(
  options: Partial<ExposureOptions> = {},
): ExposureOptions {
  return { ...EXPOSURE_DEFAULTS, ...options };
}

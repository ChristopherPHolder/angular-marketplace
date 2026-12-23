/** One line in the studio. */
export interface AverageRateRecord {
  readonly department: string;
  readonly rate: string;
  readonly since: string;
}

/** What a market can choose about this widget. */
export interface AverageRateOptions {
  readonly title: string;
  readonly rows: readonly AverageRateRecord[];
}

export const AVERAGE_RATE_DEFAULTS: AverageRateOptions = {
  title: 'Average rate',
  rows: [
    {
      department: 'Electronics',
      rate: '8 %',
      since: 'January',
    },
    {
      department: 'Fashion',
      rate: '14 %',
      since: 'April',
    },
    {
      department: 'Home',
      rate: '11 %',
      since: 'January',
    },
    {
      department: 'Collectibles',
      rate: '12.5 %',
      since: 'June',
    },
  ],
};

/** Fills the gaps. */
export function readAverageRateOptions(
  options: Partial<AverageRateOptions> = {},
): AverageRateOptions {
  return { ...AVERAGE_RATE_DEFAULTS, ...options };
}

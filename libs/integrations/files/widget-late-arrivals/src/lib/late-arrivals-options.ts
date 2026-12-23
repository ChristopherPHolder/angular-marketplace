/** One line in the studio. */
export interface LateArrivalsRecord {
  readonly file: string;
  readonly due: string;
  readonly arrived: string;
}

/** What a market can choose about this widget. */
export interface LateArrivalsOptions {
  readonly title: string;
  readonly rows: readonly LateArrivalsRecord[];
}

export const LATE_ARRIVALS_DEFAULTS: LateArrivalsOptions = {
  title: 'Late arrivals',
  rows: [
    {
      file: 'prices.csv',
      due: '02:00',
      arrived: '04:12',
    },
    {
      file: 'stock.csv',
      due: '06:00',
      arrived: '06:47',
    },
    {
      file: 'orders.xml',
      due: '12:00',
      arrived: '13:05',
    },
  ],
};

/** Fills the gaps. */
export function readLateArrivalsOptions(
  options: Partial<LateArrivalsOptions> = {},
): LateArrivalsOptions {
  return { ...LATE_ARRIVALS_DEFAULTS, ...options };
}

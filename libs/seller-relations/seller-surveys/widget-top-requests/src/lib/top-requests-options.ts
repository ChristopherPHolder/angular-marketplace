/** One line in the studio. */
export interface TopRequestsPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface TopRequestsOptions {
  readonly title: string;
  readonly rows: readonly TopRequestsPoint[];
}

export const TOP_REQUESTS_DEFAULTS: TopRequestsOptions = {
  title: 'Top requests',
  rows: [
    {
      label: 'Bulk price changes',
      value: 418,
    },
    {
      label: 'Faster payouts',
      value: 377,
    },
    {
      label: 'Shipping labels abroad',
      value: 264,
    },
    {
      label: 'Better statistics',
      value: 198,
    },
  ],
};

/** Fills the gaps. */
export function readTopRequestsOptions(
  options: Partial<TopRequestsOptions> = {},
): TopRequestsOptions {
  return { ...TOP_REQUESTS_DEFAULTS, ...options };
}

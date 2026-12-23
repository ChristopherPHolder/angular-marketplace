/** One line in the studio. */
export interface TopConsumerPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface TopConsumerOptions {
  readonly title: string;
  readonly rows: readonly TopConsumerPoint[];
}

export const TOP_CONSUMER_DEFAULTS: TopConsumerOptions = {
  title: 'Top consumers',
  rows: [
    {
      label: 'Mobile app',
      value: 182000,
    },
    {
      label: 'Price watcher',
      value: 64000,
    },
    {
      label: 'Accounting sync',
      value: 21500,
    },
    {
      label: 'Label printer',
      value: 4300,
    },
  ],
};

/** Fills the gaps. */
export function readTopConsumerOptions(
  options: Partial<TopConsumerOptions> = {},
): TopConsumerOptions {
  return { ...TOP_CONSUMER_DEFAULTS, ...options };
}

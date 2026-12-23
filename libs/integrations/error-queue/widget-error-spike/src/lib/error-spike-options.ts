/** One line in the studio. */
export interface ErrorSpikePoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface ErrorSpikeOptions {
  readonly title: string;
  readonly rows: readonly ErrorSpikePoint[];
}

export const ERROR_SPIKE_DEFAULTS: ErrorSpikeOptions = {
  title: 'Errors by hour',
  rows: [
    {
      label: '09:00',
      value: 4,
    },
    {
      label: '10:00',
      value: 6,
    },
    {
      label: '11:00',
      value: 38,
    },
    {
      label: '12:00',
      value: 72,
    },
    {
      label: '13:00',
      value: 19,
    },
  ],
};

/** Fills the gaps. */
export function readErrorSpikeOptions(
  options: Partial<ErrorSpikeOptions> = {},
): ErrorSpikeOptions {
  return { ...ERROR_SPIKE_DEFAULTS, ...options };
}

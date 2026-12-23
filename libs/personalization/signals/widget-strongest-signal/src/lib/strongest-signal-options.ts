/** One line in the studio. */
export interface StrongestSignalPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface StrongestSignalOptions {
  readonly title: string;
  readonly rows: readonly StrongestSignalPoint[];
}

export const STRONGEST_SIGNAL_DEFAULTS: StrongestSignalOptions = {
  title: 'Strongest signals',
  rows: [
    {
      label: 'Items saved',
      value: 31,
    },
    {
      label: 'Searches',
      value: 24,
    },
    {
      label: 'Time on a page',
      value: 11,
    },
    {
      label: 'Device',
      value: 3,
    },
  ],
};

/** Fills the gaps. */
export function readStrongestSignalOptions(
  options: Partial<StrongestSignalOptions> = {},
): StrongestSignalOptions {
  return { ...STRONGEST_SIGNAL_DEFAULTS, ...options };
}

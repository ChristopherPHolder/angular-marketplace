/** One line in the studio. */
export interface UpgradesPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface UpgradesOptions {
  readonly title: string;
  readonly rows: readonly UpgradesPoint[];
}

export const UPGRADES_DEFAULTS: UpgradesOptions = {
  title: 'Upgrades',
  rows: [
    {
      label: 'July',
      value: 34,
    },
    {
      label: 'August',
      value: 29,
    },
    {
      label: 'September',
      value: 51,
    },
    {
      label: 'October',
      value: 46,
    },
    {
      label: 'November',
      value: 63,
    },
  ],
};

/** Fills the gaps. */
export function readUpgradesOptions(
  options: Partial<UpgradesOptions> = {},
): UpgradesOptions {
  return { ...UPGRADES_DEFAULTS, ...options };
}

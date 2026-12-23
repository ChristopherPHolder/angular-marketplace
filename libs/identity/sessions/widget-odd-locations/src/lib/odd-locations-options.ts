/** One line in the studio. */
export interface OddLocationsRecord {
  readonly who: string;
  readonly place: string;
  readonly when: string;
}

/** What a market can choose about this widget. */
export interface OddLocationsOptions {
  readonly title: string;
  readonly rows: readonly OddLocationsRecord[];
}

export const ODD_LOCATIONS_DEFAULTS: OddLocationsOptions = {
  title: 'Odd locations',
  rows: [
    {
      who: 'Kim Berg',
      place: 'Singapore',
      when: '03:14',
    },
    {
      who: 'Ari Novak',
      place: 'Reykjavík',
      when: '05:02',
    },
    {
      who: 'Sam Ortiz',
      place: 'Lima',
      when: '22:40',
    },
  ],
};

/** Fills the gaps. */
export function readOddLocationsOptions(
  options: Partial<OddLocationsOptions> = {},
): OddLocationsOptions {
  return { ...ODD_LOCATIONS_DEFAULTS, ...options };
}

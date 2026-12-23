/** One line in the studio. */
export interface UptimeTodayPart {
  readonly name: string;
  readonly share: number;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface UptimeTodayOptions {
  readonly title: string;
  readonly parts: readonly UptimeTodayPart[];
}

export const UPTIME_TODAY_DEFAULTS: UptimeTodayOptions = {
  title: 'Uptime today',
  parts: [
    {
      name: 'Shop',
      share: 100,
      text: 'No interruption',
    },
    {
      name: 'Payments',
      share: 99,
      text: 'One short pause',
    },
    {
      name: 'Search',
      share: 97,
      text: 'Slow for a quarter of an hour',
    },
    {
      name: 'Imports',
      share: 88,
      text: 'A failed run at night',
    },
  ],
};

/** Fills the gaps. */
export function readUptimeTodayOptions(
  options: Partial<UptimeTodayOptions> = {},
): UptimeTodayOptions {
  return { ...UPTIME_TODAY_DEFAULTS, ...options };
}

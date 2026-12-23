/** One line in the studio. */
export interface EarnedTodayPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface EarnedTodayOptions {
  readonly title: string;
  readonly rows: readonly EarnedTodayPoint[];
}

export const EARNED_TODAY_DEFAULTS: EarnedTodayOptions = {
  title: 'Earned today',
  rows: [
    {
      label: '08:00',
      value: 420,
    },
    {
      label: '10:00',
      value: 1350,
    },
    {
      label: '12:00',
      value: 1980,
    },
    {
      label: '14:00',
      value: 1610,
    },
    {
      label: '16:00',
      value: 2240,
    },
  ],
};

/** Fills the gaps. */
export function readEarnedTodayOptions(
  options: Partial<EarnedTodayOptions> = {},
): EarnedTodayOptions {
  return { ...EARNED_TODAY_DEFAULTS, ...options };
}

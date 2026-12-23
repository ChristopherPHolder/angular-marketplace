/** What a market can choose about this widget. */
export interface MissedTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MISSED_TODAY_DEFAULTS: MissedTodayOptions = {
  title: 'Missed pickups',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMissedTodayOptions(
  options: Partial<MissedTodayOptions> = {},
): MissedTodayOptions {
  const chosen = { ...MISSED_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

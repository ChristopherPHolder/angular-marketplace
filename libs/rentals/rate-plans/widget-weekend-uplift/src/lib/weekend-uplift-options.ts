/** What a market can choose about this widget. */
export interface WeekendUpliftOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WEEKEND_UPLIFT_DEFAULTS: WeekendUpliftOptions = {
  title: 'Rate cards in use',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWeekendUpliftOptions(
  options: Partial<WeekendUpliftOptions> = {},
): WeekendUpliftOptions {
  const chosen = { ...WEEKEND_UPLIFT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

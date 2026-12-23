/** What a market can choose about this widget. */
export interface TodaySLaunchesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TODAY_SLAUNCHES_DEFAULTS: TodaySLaunchesOptions = {
  title: 'Launching today',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTodaySLaunchesOptions(
  options: Partial<TodaySLaunchesOptions> = {},
): TodaySLaunchesOptions {
  const chosen = { ...TODAY_SLAUNCHES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

/** What a market can choose about this widget. */
export interface LaunchesAheadOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LAUNCHES_AHEAD_DEFAULTS: LaunchesAheadOptions = {
  title: 'Launches ahead',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLaunchesAheadOptions(
  options: Partial<LaunchesAheadOptions> = {},
): LaunchesAheadOptions {
  const chosen = { ...LAUNCHES_AHEAD_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

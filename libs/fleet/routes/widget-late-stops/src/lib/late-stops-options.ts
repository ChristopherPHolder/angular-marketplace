/** What a market can choose about this widget. */
export interface LateStopsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LATE_STOPS_DEFAULTS: LateStopsOptions = {
  title: 'Late stops',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLateStopsOptions(
  options: Partial<LateStopsOptions> = {},
): LateStopsOptions {
  const chosen = { ...LATE_STOPS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

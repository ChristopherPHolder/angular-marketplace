/** What a market can choose about this widget. */
export interface DistanceTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DISTANCE_TODAY_DEFAULTS: DistanceTodayOptions = {
  title: 'Distance by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDistanceTodayOptions(
  options: Partial<DistanceTodayOptions> = {},
): DistanceTodayOptions {
  const chosen = { ...DISTANCE_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

/** What a market can choose about this widget. */
export interface ArrivalsTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ARRIVALS_TODAY_DEFAULTS: ArrivalsTodayOptions = {
  title: 'Arriving next',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readArrivalsTodayOptions(
  options: Partial<ArrivalsTodayOptions> = {},
): ArrivalsTodayOptions {
  const chosen = { ...ARRIVALS_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

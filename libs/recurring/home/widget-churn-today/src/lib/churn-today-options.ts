/** What a market can choose about this widget. */
export interface ChurnTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CHURN_TODAY_DEFAULTS: ChurnTodayOptions = {
  title: 'Cancelled',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readChurnTodayOptions(
  options: Partial<ChurnTodayOptions> = {},
): ChurnTodayOptions {
  const chosen = { ...CHURN_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

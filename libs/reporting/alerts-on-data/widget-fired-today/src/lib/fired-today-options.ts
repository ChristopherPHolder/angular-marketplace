/** What a market can choose about this widget. */
export interface FiredTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FIRED_TODAY_DEFAULTS: FiredTodayOptions = {
  title: 'Fired today',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFiredTodayOptions(
  options: Partial<FiredTodayOptions> = {},
): FiredTodayOptions {
  const chosen = { ...FIRED_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

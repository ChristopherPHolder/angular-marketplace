/** What a market can choose about this widget. */
export interface RefusedTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REFUSED_TODAY_DEFAULTS: RefusedTodayOptions = {
  title: 'Refused recently',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRefusedTodayOptions(
  options: Partial<RefusedTodayOptions> = {},
): RefusedTodayOptions {
  const chosen = { ...REFUSED_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

/** What a market can choose about this widget. */
export interface TakenTodayOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TAKEN_TODAY_DEFAULTS: TakenTodayOptions = {
  title: 'Taken by method',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTakenTodayOptions(
  options: Partial<TakenTodayOptions> = {},
): TakenTodayOptions {
  const chosen = { ...TAKEN_TODAY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

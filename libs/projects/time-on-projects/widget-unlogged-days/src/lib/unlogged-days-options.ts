/** What a market can choose about this widget. */
export interface UnloggedDaysOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNLOGGED_DAYS_DEFAULTS: UnloggedDaysOptions = {
  title: 'Still being recorded',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnloggedDaysOptions(
  options: Partial<UnloggedDaysOptions> = {},
): UnloggedDaysOptions {
  const chosen = { ...UNLOGGED_DAYS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

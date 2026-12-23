/** What a market can choose about this widget. */
export interface FreeThisWeekOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FREE_THIS_WEEK_DEFAULTS: FreeThisWeekOptions = {
  title: 'Free this week',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFreeThisWeekOptions(
  options: Partial<FreeThisWeekOptions> = {},
): FreeThisWeekOptions {
  const chosen = { ...FREE_THIS_WEEK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

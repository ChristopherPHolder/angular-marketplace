/** What a market can choose about this widget. */
export interface ChangesThisWeekOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CHANGES_THIS_WEEK_DEFAULTS: ChangesThisWeekOptions = {
  title: 'Price changes to do',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readChangesThisWeekOptions(
  options: Partial<ChangesThisWeekOptions> = {},
): ChangesThisWeekOptions {
  const chosen = { ...CHANGES_THIS_WEEK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

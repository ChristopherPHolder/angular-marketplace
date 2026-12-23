/** What a market can choose about this widget. */
export interface NewThisWeekOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEW_THIS_WEEK_DEFAULTS: NewThisWeekOptions = {
  title: 'Newest subscribers',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNewThisWeekOptions(
  options: Partial<NewThisWeekOptions> = {},
): NewThisWeekOptions {
  const chosen = { ...NEW_THIS_WEEK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

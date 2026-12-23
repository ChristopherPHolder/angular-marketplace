/** What a market can choose about this widget. */
export interface DueThisWeekOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DUE_THIS_WEEK_DEFAULTS: DueThisWeekOptions = {
  title: 'Next cover to end',
  link: 'Open the cover',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readDueThisWeekOptions(
  options: Partial<DueThisWeekOptions> = {},
): DueThisWeekOptions {
  return { ...DUE_THIS_WEEK_DEFAULTS, ...options };
}

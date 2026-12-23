/** What a market can choose about this widget. */
export interface DueThisWeekOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const DUE_THIS_WEEK_DEFAULTS: DueThisWeekOptions = {
  title: 'Next deadline',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readDueThisWeekOptions(
  options: Partial<DueThisWeekOptions> = {},
): DueThisWeekOptions {
  return { ...DUE_THIS_WEEK_DEFAULTS, ...options };
}

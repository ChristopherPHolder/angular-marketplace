/** What a market can choose about this widget. */
export interface UpcomingChangeOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const UPCOMING_CHANGE_DEFAULTS: UpcomingChangeOptions = {
  title: 'Upcoming change',
  link: 'See the new rate',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readUpcomingChangeOptions(
  options: Partial<UpcomingChangeOptions> = {},
): UpcomingChangeOptions {
  return { ...UPCOMING_CHANGE_DEFAULTS, ...options };
}

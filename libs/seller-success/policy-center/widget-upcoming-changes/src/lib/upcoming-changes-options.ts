/** What a market can choose about this widget. */
export interface UpcomingChangesOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const UPCOMING_CHANGES_DEFAULTS: UpcomingChangesOptions = {
  title: 'Next rule takes effect',
  link: 'Read the rule',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readUpcomingChangesOptions(
  options: Partial<UpcomingChangesOptions> = {},
): UpcomingChangesOptions {
  return { ...UPCOMING_CHANGES_DEFAULTS, ...options };
}

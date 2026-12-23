/** What a market can choose about this widget. */
export interface OldestAppealOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const OLDEST_APPEAL_DEFAULTS: OldestAppealOptions = {
  title: 'Oldest appeal',
  link: 'Read the appeal',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readOldestAppealOptions(
  options: Partial<OldestAppealOptions> = {},
): OldestAppealOptions {
  return { ...OLDEST_APPEAL_DEFAULTS, ...options };
}

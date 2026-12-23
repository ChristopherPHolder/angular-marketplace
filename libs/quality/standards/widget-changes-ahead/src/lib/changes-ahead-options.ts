/** What a market can choose about this widget. */
export interface ChangesAheadOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CHANGES_AHEAD_DEFAULTS: ChangesAheadOptions = {
  title: 'Next change',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readChangesAheadOptions(
  options: Partial<ChangesAheadOptions> = {},
): ChangesAheadOptions {
  return { ...CHANGES_AHEAD_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface OldestErrorOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const OLDEST_ERROR_DEFAULTS: OldestErrorOptions = {
  title: 'Oldest error',
  link: 'Open the error',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readOldestErrorOptions(
  options: Partial<OldestErrorOptions> = {},
): OldestErrorOptions {
  return { ...OLDEST_ERROR_DEFAULTS, ...options };
}

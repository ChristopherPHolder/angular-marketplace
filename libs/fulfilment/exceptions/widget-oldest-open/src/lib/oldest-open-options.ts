/** What a market can choose about this widget. */
export interface OldestOpenOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const OLDEST_OPEN_DEFAULTS: OldestOpenOptions = {
  title: 'Oldest open problem',
  link: 'Open the case',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readOldestOpenOptions(
  options: Partial<OldestOpenOptions> = {},
): OldestOpenOptions {
  return { ...OLDEST_OPEN_DEFAULTS, ...options };
}

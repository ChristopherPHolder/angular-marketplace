/** What a market can choose about this widget. */
export interface OldestBackorderOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const OLDEST_BACKORDER_DEFAULTS: OldestBackorderOptions = {
  title: 'Oldest backorder',
  link: 'Open the order',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readOldestBackorderOptions(
  options: Partial<OldestBackorderOptions> = {},
): OldestBackorderOptions {
  return { ...OLDEST_BACKORDER_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface SaveThisSearchOptions {
  readonly title: string;
  readonly text: string;
}

export const SAVE_THIS_SEARCH_DEFAULTS: SaveThisSearchOptions = {
  title: 'Save this search',
  text: 'We tell you when something new comes in that fits.',
};

/** Fills the gaps. */
export function readSaveThisSearchOptions(
  options: Partial<SaveThisSearchOptions> = {},
): SaveThisSearchOptions {
  return { ...SAVE_THIS_SEARCH_DEFAULTS, ...options };
}

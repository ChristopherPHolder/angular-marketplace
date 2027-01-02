/** What a market can choose about this widget. */
export interface SearchBarOptions {
  readonly placeholder: string;
  /** On the results: new words leave the filters as they are. */
  readonly keepsFilters: boolean;
}

export const SEARCH_BAR_DEFAULTS: SearchBarOptions = {
  placeholder: 'What are you looking for?',
  keepsFilters: false,
};

/** Fills the gaps. */
export function readSearchBarOptions(
  options: Partial<SearchBarOptions> = {},
): SearchBarOptions {
  return { ...SEARCH_BAR_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface SearchBarOptions {
  readonly placeholder: string;
}

export const SEARCH_BAR_DEFAULTS: SearchBarOptions = {
  placeholder: 'What are you looking for?',
};

/** Fills the gaps. */
export function readSearchBarOptions(
  options: Partial<SearchBarOptions> = {},
): SearchBarOptions {
  return { ...SEARCH_BAR_DEFAULTS, ...options };
}

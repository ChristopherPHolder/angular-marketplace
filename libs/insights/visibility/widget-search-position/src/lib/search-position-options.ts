/** What a market can choose about this widget. */
export interface SearchPositionOptions {
  readonly title: string;
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
}

export const SEARCH_POSITION_DEFAULTS: SearchPositionOptions = {
  title: 'Average place in results',
  period: 'last-30-days',
};

/** Fills the gaps. */
export function readSearchPositionOptions(
  options: Partial<SearchPositionOptions> = {},
): SearchPositionOptions {
  return { ...SEARCH_POSITION_DEFAULTS, ...options };
}

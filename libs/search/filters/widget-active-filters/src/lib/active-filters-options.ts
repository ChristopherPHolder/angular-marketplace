/** What a market can choose about this widget. */
export interface ActiveFiltersOptions {
  readonly whenEmpty: 'hide' | 'say';
}

export const ACTIVE_FILTERS_DEFAULTS: ActiveFiltersOptions = {
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readActiveFiltersOptions(
  options: Partial<ActiveFiltersOptions> = {},
): ActiveFiltersOptions {
  return { ...ACTIVE_FILTERS_DEFAULTS, ...options };
}

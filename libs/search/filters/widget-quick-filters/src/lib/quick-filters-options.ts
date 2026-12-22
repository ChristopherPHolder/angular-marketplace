/** What a market can choose about this widget. */
export interface QuickFiltersOptions {
  readonly whenEmpty: 'hide' | 'say';
}

export const QUICK_FILTERS_DEFAULTS: QuickFiltersOptions = {
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readQuickFiltersOptions(
  options: Partial<QuickFiltersOptions> = {},
): QuickFiltersOptions {
  return { ...QUICK_FILTERS_DEFAULTS, ...options };
}

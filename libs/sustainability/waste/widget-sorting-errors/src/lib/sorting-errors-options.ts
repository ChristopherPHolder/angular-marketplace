/** What a market can choose about this widget. */
export interface SortingErrorsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SORTING_ERRORS_DEFAULTS: SortingErrorsOptions = {
  title: 'Sorting errors',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSortingErrorsOptions(
  options: Partial<SortingErrorsOptions> = {},
): SortingErrorsOptions {
  const chosen = { ...SORTING_ERRORS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

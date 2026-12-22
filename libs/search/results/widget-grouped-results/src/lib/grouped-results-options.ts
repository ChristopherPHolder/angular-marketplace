/** What a market can choose about this widget. */
export interface GroupedResultsOptions {
  readonly whenEmpty: 'hide' | 'say';
}

export const GROUPED_RESULTS_DEFAULTS: GroupedResultsOptions = {
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readGroupedResultsOptions(
  options: Partial<GroupedResultsOptions> = {},
): GroupedResultsOptions {
  return { ...GROUPED_RESULTS_DEFAULTS, ...options };
}

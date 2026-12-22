/** What a market can choose about this widget. */
export interface NoResultsOptions {
  readonly title: string;
  readonly text: string;
}

export const NO_RESULTS_DEFAULTS: NoResultsOptions = {
  title: 'Nothing fits exactly',
  text: 'Try other words, or leave something open. New things come in every day.',
};

/** Fills the gaps. */
export function readNoResultsOptions(
  options: Partial<NoResultsOptions> = {},
): NoResultsOptions {
  return { ...NO_RESULTS_DEFAULTS, ...options };
}

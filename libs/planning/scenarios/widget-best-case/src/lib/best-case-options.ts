/** What a market can choose about this widget. */
export interface BestCaseOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const BEST_CASE_DEFAULTS: BestCaseOptions = {
  title: 'Best case',
  link: 'Open best case',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readBestCaseOptions(
  options: Partial<BestCaseOptions> = {},
): BestCaseOptions {
  return { ...BEST_CASE_DEFAULTS, ...options };
}

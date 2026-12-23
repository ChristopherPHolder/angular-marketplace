/** What a market can choose about this widget. */
export interface WorstCaseOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const WORST_CASE_DEFAULTS: WorstCaseOptions = {
  title: 'Worst case',
  link: 'Open worst case',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readWorstCaseOptions(
  options: Partial<WorstCaseOptions> = {},
): WorstCaseOptions {
  return { ...WORST_CASE_DEFAULTS, ...options };
}

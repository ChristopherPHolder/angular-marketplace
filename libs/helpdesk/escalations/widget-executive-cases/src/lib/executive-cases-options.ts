/** What a market can choose about this widget. */
export interface ExecutiveCasesOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXECUTIVE_CASES_DEFAULTS: ExecutiveCasesOptions = {
  title: 'Watched from the top',
  link: 'Open watched from the top',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readExecutiveCasesOptions(
  options: Partial<ExecutiveCasesOptions> = {},
): ExecutiveCasesOptions {
  return { ...EXECUTIVE_CASES_DEFAULTS, ...options };
}

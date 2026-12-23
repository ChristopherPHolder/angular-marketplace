/** What a market can choose about this widget. */
export interface CaseStatusOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CASE_STATUS_DEFAULTS: CaseStatusOptions = {
  title: 'Your case',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readCaseStatusOptions(
  options: Partial<CaseStatusOptions> = {},
): CaseStatusOptions {
  return { ...CASE_STATUS_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface OpenCasesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OPEN_CASES_DEFAULTS: OpenCasesOptions = {
  title: 'Open cases',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOpenCasesOptions(
  options: Partial<OpenCasesOptions> = {},
): OpenCasesOptions {
  const chosen = { ...OPEN_CASES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

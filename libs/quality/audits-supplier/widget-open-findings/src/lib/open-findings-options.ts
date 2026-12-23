/** What a market can choose about this widget. */
export interface OpenFindingsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OPEN_FINDINGS_DEFAULTS: OpenFindingsOptions = {
  title: 'Audit reports in draft',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOpenFindingsOptions(
  options: Partial<OpenFindingsOptions> = {},
): OpenFindingsOptions {
  const chosen = { ...OPEN_FINDINGS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

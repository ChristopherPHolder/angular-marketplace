/** What a market can choose about this widget. */
export interface BrokenReportsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const BROKEN_REPORTS_DEFAULTS: BrokenReportsOptions = {
  title: 'Broken reports',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readBrokenReportsOptions(
  options: Partial<BrokenReportsOptions> = {},
): BrokenReportsOptions {
  const chosen = { ...BROKEN_REPORTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

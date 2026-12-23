/** What a market can choose about this widget. */
export interface AccruedTotalOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ACCRUED_TOTAL_DEFAULTS: AccruedTotalOptions = {
  title: 'Rebates by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAccruedTotalOptions(
  options: Partial<AccruedTotalOptions> = {},
): AccruedTotalOptions {
  const chosen = { ...ACCRUED_TOTAL_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

/** What a market can choose about this widget. */
export interface MissedSalesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MISSED_SALES_DEFAULTS: MissedSalesOptions = {
  title: 'Seen but not bought',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMissedSalesOptions(
  options: Partial<MissedSalesOptions> = {},
): MissedSalesOptions {
  const chosen = { ...MISSED_SALES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

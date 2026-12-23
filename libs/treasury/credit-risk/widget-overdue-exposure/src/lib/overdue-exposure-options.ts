/** What a market can choose about this widget. */
export interface OverdueExposureOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OVERDUE_EXPOSURE_DEFAULTS: OverdueExposureOptions = {
  title: 'Customers by state',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOverdueExposureOptions(
  options: Partial<OverdueExposureOptions> = {},
): OverdueExposureOptions {
  const chosen = { ...OVERDUE_EXPOSURE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

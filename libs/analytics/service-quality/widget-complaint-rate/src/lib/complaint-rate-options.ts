/** What a market can choose about this widget. */
export interface ComplaintRateOptions {
  readonly title: string;
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
}

export const COMPLAINT_RATE_DEFAULTS: ComplaintRateOptions = {
  title: 'Claims',
  period: 'last-30-days',
};

/** Fills the gaps. */
export function readComplaintRateOptions(
  options: Partial<ComplaintRateOptions> = {},
): ComplaintRateOptions {
  return { ...COMPLAINT_RATE_DEFAULTS, ...options };
}

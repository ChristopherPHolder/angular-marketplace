/** What a market can choose about this widget. */
export interface ZeroResultRateOptions {
  readonly title: string;
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
}

export const ZERO_RESULT_RATE_DEFAULTS: ZeroResultRateOptions = {
  title: 'Searches without results',
  period: 'last-30-days',
};

/** Fills the gaps. */
export function readZeroResultRateOptions(
  options: Partial<ZeroResultRateOptions> = {},
): ZeroResultRateOptions {
  return { ...ZERO_RESULT_RATE_DEFAULTS, ...options };
}

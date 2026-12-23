/** What a market can choose about this widget. */
export interface AverageEstimateOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const AVERAGE_ESTIMATE_DEFAULTS: AverageEstimateOptions = {
  title: 'Work of assessors',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readAverageEstimateOptions(
  options: Partial<AverageEstimateOptions> = {},
): AverageEstimateOptions {
  return { ...AVERAGE_ESTIMATE_DEFAULTS, ...options };
}

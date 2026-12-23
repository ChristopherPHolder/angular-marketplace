/** What a market can choose about this widget. */
export interface AdPerformanceOptions {
  readonly title: string;
}

export const AD_PERFORMANCE_DEFAULTS: AdPerformanceOptions = {
  title: 'How your ads do',
};

/** Fills the gaps. */
export function readAdPerformanceOptions(
  options: Partial<AdPerformanceOptions> = {},
): AdPerformanceOptions {
  return { ...AD_PERFORMANCE_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface ThresholdsNearOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const THRESHOLDS_NEAR_DEFAULTS: ThresholdsNearOptions = {
  title: 'Thresholds coming close',
  text: 'Sales in some countries are close to a tax limit.',
  link: 'Check thresholds',
  path: 'cross-border/import-taxes',
  canClose: true,
};

/** Fills the gaps. */
export function readThresholdsNearOptions(
  options: Partial<ThresholdsNearOptions> = {},
): ThresholdsNearOptions {
  return { ...THRESHOLDS_NEAR_DEFAULTS, ...options };
}

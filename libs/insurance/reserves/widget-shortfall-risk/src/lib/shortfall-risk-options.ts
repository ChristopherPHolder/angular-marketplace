/** What a market can choose about this widget. */
export interface ShortfallRiskOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const SHORTFALL_RISK_DEFAULTS: ShortfallRiskOptions = {
  title: 'Watch the reserves',
  text: 'Open claims are growing. Check that the reserves are enough.',
  link: 'Review reserves',
  path: 'insurance/reserves',
  canClose: true,
};

/** Fills the gaps. */
export function readShortfallRiskOptions(
  options: Partial<ShortfallRiskOptions> = {},
): ShortfallRiskOptions {
  return { ...SHORTFALL_RISK_DEFAULTS, ...options };
}

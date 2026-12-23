/** What a market can choose about this widget. */
export interface RiskSpikesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RISK_SPIKES_DEFAULTS: RiskSpikesOptions = {
  title: 'Risk spikes',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRiskSpikesOptions(
  options: Partial<RiskSpikesOptions> = {},
): RiskSpikesOptions {
  const chosen = { ...RISK_SPIKES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

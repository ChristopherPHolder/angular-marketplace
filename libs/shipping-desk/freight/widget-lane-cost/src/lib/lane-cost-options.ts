/** What a market can choose about this widget. */
export interface LaneCostOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LANE_COST_DEFAULTS: LaneCostOptions = {
  title: 'Cost by provider',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLaneCostOptions(
  options: Partial<LaneCostOptions> = {},
): LaneCostOptions {
  const chosen = { ...LANE_COST_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

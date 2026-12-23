/** What a market can choose about this widget. */
export interface CheapestLaneOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CHEAPEST_LANE_DEFAULTS: CheapestLaneOptions = {
  title: 'Cheapest lanes',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCheapestLaneOptions(
  options: Partial<CheapestLaneOptions> = {},
): CheapestLaneOptions {
  const chosen = { ...CHEAPEST_LANE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

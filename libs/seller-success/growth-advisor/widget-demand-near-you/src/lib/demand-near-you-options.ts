/** What a market can choose about this widget. */
export interface DemandNearYouOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DEMAND_NEAR_YOU_DEFAULTS: DemandNearYouOptions = {
  title: 'In demand now',
  count: 4,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDemandNearYouOptions(
  options: Partial<DemandNearYouOptions> = {},
): DemandNearYouOptions {
  const chosen = { ...DEMAND_NEAR_YOU_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

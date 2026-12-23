/** What a market can choose about this widget. */
export interface LiftEstimateOptions {
  readonly title: string;
  readonly views: number;
  readonly rate: number;
  readonly lift: number;
}

export const LIFT_ESTIMATE_DEFAULTS: LiftEstimateOptions = {
  title: 'What better content brings',
  views: 5000,
  rate: 2,
  lift: 15,
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLiftEstimateOptions(
  options: Partial<LiftEstimateOptions> = {},
): LiftEstimateOptions {
  const chosen = { ...LIFT_ESTIMATE_DEFAULTS, ...options };
  return {
    ...chosen,
    views: Math.min(1000000, Math.max(100, chosen.views)),
    rate: Math.min(20, Math.max(0, chosen.rate)),
    lift: Math.min(100, Math.max(0, chosen.lift)),
  };
}

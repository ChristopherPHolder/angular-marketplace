/** What a market can choose about this widget. */
export interface OffersRunningOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OFFERS_RUNNING_DEFAULTS: OffersRunningOptions = {
  title: 'Groups with offers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOffersRunningOptions(
  options: Partial<OffersRunningOptions> = {},
): OffersRunningOptions {
  const chosen = { ...OFFERS_RUNNING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

/** What a market can choose about this widget. */
export interface EligibleLanesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ELIGIBLE_LANES_DEFAULTS: EligibleLanesOptions = {
  title: 'Green lane rules',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readEligibleLanesOptions(
  options: Partial<EligibleLanesOptions> = {},
): EligibleLanesOptions {
  const chosen = { ...ELIGIBLE_LANES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

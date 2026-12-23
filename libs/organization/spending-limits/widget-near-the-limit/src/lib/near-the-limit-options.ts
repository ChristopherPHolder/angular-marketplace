/** What a market can choose about this widget. */
export interface NearTheLimitOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEAR_THE_LIMIT_DEFAULTS: NearTheLimitOptions = {
  title: 'Budgets close to the limit',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNearTheLimitOptions(
  options: Partial<NearTheLimitOptions> = {},
): NearTheLimitOptions {
  const chosen = { ...NEAR_THE_LIMIT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

/** What a market can choose about this widget. */
export interface UnprovenClaimsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNPROVEN_CLAIMS_DEFAULTS: UnprovenClaimsOptions = {
  title: 'Unproven claims',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnprovenClaimsOptions(
  options: Partial<UnprovenClaimsOptions> = {},
): UnprovenClaimsOptions {
  const chosen = { ...UNPROVEN_CLAIMS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

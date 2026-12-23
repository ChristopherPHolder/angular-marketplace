/** What a market can choose about this widget. */
export interface ClaimsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CLAIMS_DEFAULTS: ClaimsOptions = {
  title: 'Claims under review',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readClaimsOptions(
  options: Partial<ClaimsOptions> = {},
): ClaimsOptions {
  const chosen = { ...CLAIMS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

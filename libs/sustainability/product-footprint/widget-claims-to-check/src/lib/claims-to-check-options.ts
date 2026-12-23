/** What a market can choose about this widget. */
export interface ClaimsToCheckOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CLAIMS_TO_CHECK_DEFAULTS: ClaimsToCheckOptions = {
  title: 'Claims to check',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readClaimsToCheckOptions(
  options: Partial<ClaimsToCheckOptions> = {},
): ClaimsToCheckOptions {
  const chosen = { ...CLAIMS_TO_CHECK_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

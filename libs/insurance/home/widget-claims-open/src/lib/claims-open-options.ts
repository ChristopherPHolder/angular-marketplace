/** What a market can choose about this widget. */
export interface ClaimsOpenOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CLAIMS_OPEN_DEFAULTS: ClaimsOpenOptions = {
  title: 'Open claims',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readClaimsOpenOptions(
  options: Partial<ClaimsOpenOptions> = {},
): ClaimsOpenOptions {
  const chosen = { ...CLAIMS_OPEN_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

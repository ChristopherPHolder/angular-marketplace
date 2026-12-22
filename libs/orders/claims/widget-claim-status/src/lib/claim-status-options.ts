/** What a market can choose about this widget. */
export interface ClaimStatusOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CLAIM_STATUS_DEFAULTS: ClaimStatusOptions = {
  title: 'Your claim',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readClaimStatusOptions(
  options: Partial<ClaimStatusOptions> = {},
): ClaimStatusOptions {
  return { ...CLAIM_STATUS_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface ClaimDeadlineOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CLAIM_DEADLINE_DEFAULTS: ClaimDeadlineOptions = {
  title: 'Next claim deadline',
  link: 'Open the claim',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readClaimDeadlineOptions(
  options: Partial<ClaimDeadlineOptions> = {},
): ClaimDeadlineOptions {
  return { ...CLAIM_DEADLINE_DEFAULTS, ...options };
}

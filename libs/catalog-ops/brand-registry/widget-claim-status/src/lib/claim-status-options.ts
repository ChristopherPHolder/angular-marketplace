/** One line in the studio. */
export interface ClaimStatusStep {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface ClaimStatusOptions {
  readonly title: string;
  readonly steps: readonly ClaimStatusStep[];
}

export const CLAIM_STATUS_DEFAULTS: ClaimStatusOptions = {
  title: 'A brand claim',
  steps: [
    {
      title: 'Claim',
      text: 'With proof of the trade mark.',
    },
    {
      title: 'Answer',
      text: 'The seller has five days.',
    },
    {
      title: 'Decision',
      text: 'The offer stays or goes.',
    },
  ],
};

/** Fills the gaps. */
export function readClaimStatusOptions(
  options: Partial<ClaimStatusOptions> = {},
): ClaimStatusOptions {
  return { ...CLAIM_STATUS_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface SignatureRequestsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SIGNATURE_REQUESTS_DEFAULTS: SignatureRequestsOptions = {
  title: 'Waiting for a signature',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSignatureRequestsOptions(
  options: Partial<SignatureRequestsOptions> = {},
): SignatureRequestsOptions {
  const chosen = { ...SIGNATURE_REQUESTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

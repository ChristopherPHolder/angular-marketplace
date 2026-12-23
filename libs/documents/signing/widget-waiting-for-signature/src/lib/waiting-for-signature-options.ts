/** What a market can choose about this widget. */
export interface WaitingForSignatureOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WAITING_FOR_SIGNATURE_DEFAULTS: WaitingForSignatureOptions = {
  title: 'Waiting for signature',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWaitingForSignatureOptions(
  options: Partial<WaitingForSignatureOptions> = {},
): WaitingForSignatureOptions {
  const chosen = { ...WAITING_FOR_SIGNATURE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

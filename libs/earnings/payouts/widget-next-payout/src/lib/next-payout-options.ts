/** What a market can choose about this widget. */
export interface NextPayoutOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_PAYOUT_DEFAULTS: NextPayoutOptions = {
  title: 'Your next payout',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextPayoutOptions(
  options: Partial<NextPayoutOptions> = {},
): NextPayoutOptions {
  return { ...NEXT_PAYOUT_DEFAULTS, ...options };
}

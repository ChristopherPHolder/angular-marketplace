/** What a market can choose about this widget. */
export interface RedeemedOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const REDEEMED_DEFAULTS: RedeemedOptions = {
  title: 'Birthday offers running',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readRedeemedOptions(
  options: Partial<RedeemedOptions> = {},
): RedeemedOptions {
  return { ...REDEEMED_DEFAULTS, ...options };
}

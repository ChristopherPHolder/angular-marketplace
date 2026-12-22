/** What a market can choose about this widget. */
export interface BuyBoxOptions {
  readonly button: string;
  readonly note: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const BUY_BOX_DEFAULTS: BuyBoxOptions = {
  button: 'Put it in the bag',
  note: 'You pay in the next step. We keep the money until it is with you.',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readBuyBoxOptions(
  options: Partial<BuyBoxOptions> = {},
): BuyBoxOptions {
  return { ...BUY_BOX_DEFAULTS, ...options };
}

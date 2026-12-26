/** What a market can choose about this widget. */
export interface BuyAgainOptions {
  readonly title: string;
}

export const BUY_AGAIN_DEFAULTS: BuyAgainOptions = { title: 'Buy again' };

/** Fills the gaps. */
export function readBuyAgainOptions(
  options: Partial<BuyAgainOptions> = {},
): BuyAgainOptions {
  return { ...BUY_AGAIN_DEFAULTS, ...options };
}

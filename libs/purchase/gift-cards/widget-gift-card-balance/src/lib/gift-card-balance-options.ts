/** Something people may type in. */
export interface GiftCardBalanceExample {
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface GiftCardBalanceOptions {
  readonly title: string;
  readonly question: string;
  readonly examples: readonly GiftCardBalanceExample[];
}

export const GIFT_CARD_BALANCE_DEFAULTS: GiftCardBalanceOptions = {
  title: 'Do you have a gift card?',
  question: 'The code on the back',
  examples: [
    {
      text: 'GC-7K2M-90QX',
    },
  ],
};

/** Fills the gaps. */
export function readGiftCardBalanceOptions(
  options: Partial<GiftCardBalanceOptions> = {},
): GiftCardBalanceOptions {
  return { ...GIFT_CARD_BALANCE_DEFAULTS, ...options };
}

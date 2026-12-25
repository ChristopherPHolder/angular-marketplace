/** What a market can choose about this widget. */
export interface SellerCardOptions {
  /**
   * How to reach somebody besides a message: their number behind a button, or
   * WhatsApp as well. Only sellers who gave a number have it.
   */
  readonly contact: 'message' | 'phone' | 'phone-and-whatsapp';
  /** A form for people without an account. The seller answers by e-mail. */
  readonly letters: boolean;
  /** The page with the privacy policy. With it, people accept it before they send a letter. */
  readonly privacyAt: string;
  /** Of the country, such as `52`, for numbers without one. WhatsApp needs it. */
  readonly callingCode: string;
  /** What a WhatsApp message starts with. The listing comes after it. */
  readonly greeting: string;
  /** Lets the logo of the design `centred` reach into the section above, such as a picture. */
  readonly overlap: boolean;
  readonly whenEmpty: 'hide' | 'say';
}

export const SELLER_CARD_DEFAULTS: SellerCardOptions = {
  contact: 'message',
  letters: false,
  privacyAt: '',
  callingCode: '',
  greeting: 'Hello, I saw your listing and would like to know more:',
  overlap: false,
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readSellerCardOptions(
  options: Partial<SellerCardOptions> = {},
): SellerCardOptions {
  return { ...SELLER_CARD_DEFAULTS, ...options };
}

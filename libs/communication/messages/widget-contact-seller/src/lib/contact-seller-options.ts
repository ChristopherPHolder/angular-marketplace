/** What a market can choose about this widget. */
export interface ContactSellerOptions {
  readonly title: string;
  readonly text: string;
  readonly submit: string;
  readonly thanks: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CONTACT_SELLER_DEFAULTS: ContactSellerOptions = {
  title: 'Contact the seller',
  text: 'Ask what you want to know before you buy.',
  submit: 'Send message',
  thanks: 'Your message is on its way',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readContactSellerOptions(
  options: Partial<ContactSellerOptions> = {},
): ContactSellerOptions {
  return { ...CONTACT_SELLER_DEFAULTS, ...options };
}

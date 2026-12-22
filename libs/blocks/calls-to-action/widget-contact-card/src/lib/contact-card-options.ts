/** What a market can choose about this widget. */
export interface ContactCardOptions {
  readonly title: string;
  readonly text: string;
  readonly label: string;
  readonly link: string;
  readonly name: string;
  readonly about: string;
  readonly picture: string;
  readonly phone: string;
  readonly email: string;
  readonly hours: string;
}

export const CONTACT_CARD_DEFAULTS: ContactCardOptions = {
  title: 'Talk to us',
  text: 'Ask whatever you want to know.',
  label: 'Write to us',
  link: 'communication/cases',
  name: '',
  about: '',
  picture: '',
  phone: '',
  email: '',
  hours: '',
};

/** Fills the gaps. */
export function readContactCardOptions(
  options: Partial<ContactCardOptions> = {},
): ContactCardOptions {
  return { ...CONTACT_CARD_DEFAULTS, ...options };
}

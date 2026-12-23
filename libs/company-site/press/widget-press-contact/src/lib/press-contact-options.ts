export interface PressPerson {
  readonly name: string;
  /** What to ask them about. */
  readonly role?: string;
  readonly phone?: string;
  readonly email?: string;
  readonly languages?: string;
}

/** What a market can choose about this widget. */
export interface PressContactOptions {
  readonly heading: string;
  readonly text: string;
  readonly people: readonly PressPerson[];
}

export const PRESS_CONTACT_DEFAULTS: PressContactOptions = {
  heading: 'Somebody who picks up',
  text: 'For people who write about us. We call back within two hours on working days, and we say so when we don’t want to comment.',
  people: [
    {
      name: 'Imke Rosenqvist',
      role: 'Company, numbers and interviews',
      phone: '+00 555 0170',
      email: 'press@mail.invalid',
      languages: 'English, German',
    },
    {
      name: 'Teodor Balcells',
      role: 'Products, safety and pictures',
      phone: '+00 555 0171',
      email: 'pictures@mail.invalid',
      languages: 'English, Spanish',
    },
  ],
};

/** Fills the gaps. */
export function readPressContactOptions(
  options: Partial<PressContactOptions> = {},
): PressContactOptions {
  return { ...PRESS_CONTACT_DEFAULTS, ...options };
}

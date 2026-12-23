/** What a market can choose about this widget. */
export interface PersonCardOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const PERSON_CARD_DEFAULTS: PersonCardOptions = {
  title: 'Who you deal with',
  attribute: 'contact-person',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readPersonCardOptions(
  options: Partial<PersonCardOptions> = {},
): PersonCardOptions {
  return { ...PERSON_CARD_DEFAULTS, ...options };
}

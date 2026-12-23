/** What a market can choose about this widget. */
export interface PersonalisationOptions {
  readonly title: string;
  readonly text: string;
  readonly submit: string;
  readonly thanks: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const PERSONALISATION_DEFAULTS: PersonalisationOptions = {
  title: 'Make it yours',
  text: 'Tell the seller what to write on it. You see a sketch before anything is done.',
  submit: 'Ask for a sketch',
  thanks: 'The seller has your words',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readPersonalisationOptions(
  options: Partial<PersonalisationOptions> = {},
): PersonalisationOptions {
  return { ...PERSONALISATION_DEFAULTS, ...options };
}

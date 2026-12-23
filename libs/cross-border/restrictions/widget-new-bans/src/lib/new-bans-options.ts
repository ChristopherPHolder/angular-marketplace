/** What a market can choose about this widget. */
export interface NewBansOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEW_BANS_DEFAULTS: NewBansOptions = {
  title: 'Next ban to apply',
  link: 'Read the restriction',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNewBansOptions(
  options: Partial<NewBansOptions> = {},
): NewBansOptions {
  return { ...NEW_BANS_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface BreachingSoonOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const BREACHING_SOON_DEFAULTS: BreachingSoonOptions = {
  title: 'Next promise to break',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readBreachingSoonOptions(
  options: Partial<BreachingSoonOptions> = {},
): BreachingSoonOptions {
  return { ...BREACHING_SOON_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface EditorialHeroOptions {
  readonly topic: string;
  readonly masthead: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const EDITORIAL_HERO_DEFAULTS: EditorialHeroOptions = {
  topic: '',
  masthead: 'The Reader',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readEditorialHeroOptions(
  options: Partial<EditorialHeroOptions> = {},
): EditorialHeroOptions {
  return { ...EDITORIAL_HERO_DEFAULTS, ...options };
}

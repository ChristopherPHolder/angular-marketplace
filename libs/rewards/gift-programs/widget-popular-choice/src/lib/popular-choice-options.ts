/** What a market can choose about this widget. */
export interface PopularChoiceOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const POPULAR_CHOICE_DEFAULTS: PopularChoiceOptions = {
  title: 'Popular choice',
  link: 'Open the gift',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readPopularChoiceOptions(
  options: Partial<PopularChoiceOptions> = {},
): PopularChoiceOptions {
  return { ...POPULAR_CHOICE_DEFAULTS, ...options };
}

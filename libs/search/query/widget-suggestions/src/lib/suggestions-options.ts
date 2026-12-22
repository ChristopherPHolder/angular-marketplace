/** What a market can choose about this widget. */
export interface SuggestionsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const SUGGESTIONS_DEFAULTS: SuggestionsOptions = {
  title: 'You could also look for',
  count: 6,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readSuggestionsOptions(
  options: Partial<SuggestionsOptions> = {},
): SuggestionsOptions {
  const chosen = { ...SUGGESTIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

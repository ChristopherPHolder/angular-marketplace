/** What a market can choose about this widget. */
export interface FieldSuggestionsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const FIELD_SUGGESTIONS_DEFAULTS: FieldSuggestionsOptions = {
  title: 'Suggested fields',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readFieldSuggestionsOptions(
  options: Partial<FieldSuggestionsOptions> = {},
): FieldSuggestionsOptions {
  const chosen = { ...FIELD_SUGGESTIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

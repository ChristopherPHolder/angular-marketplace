/** What a market can choose about this widget. */
export interface ReorderSuggestionsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const REORDER_SUGGESTIONS_DEFAULTS: ReorderSuggestionsOptions = {
  title: 'Worth reordering',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readReorderSuggestionsOptions(
  options: Partial<ReorderSuggestionsOptions> = {},
): ReorderSuggestionsOptions {
  const chosen = { ...REORDER_SUGGESTIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

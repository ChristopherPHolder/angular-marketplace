/** One line in the studio. */
export interface MergeSuggestionsStep {
  readonly title: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface MergeSuggestionsOptions {
  readonly title: string;
  readonly steps: readonly MergeSuggestionsStep[];
}

export const MERGE_SUGGESTIONS_DEFAULTS: MergeSuggestionsOptions = {
  title: 'Merging duplicates',
  steps: [
    {
      title: 'Compare',
      text: 'Name, number and picture.',
    },
    {
      title: 'Keep',
      text: 'The record with more information.',
    },
    {
      title: 'Redirect',
      text: 'Old links lead to the kept one.',
    },
  ],
};

/** Fills the gaps. */
export function readMergeSuggestionsOptions(
  options: Partial<MergeSuggestionsOptions> = {},
): MergeSuggestionsOptions {
  return { ...MERGE_SUGGESTIONS_DEFAULTS, ...options };
}

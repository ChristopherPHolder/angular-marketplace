/** What a market can choose about this widget. */
export interface UnratedCategoriesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNRATED_CATEGORIES_DEFAULTS: UnratedCategoriesOptions = {
  title: 'Unrated categories',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUnratedCategoriesOptions(
  options: Partial<UnratedCategoriesOptions> = {},
): UnratedCategoriesOptions {
  const chosen = { ...UNRATED_CATEGORIES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

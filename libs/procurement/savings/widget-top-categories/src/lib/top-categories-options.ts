/** What a market can choose about this widget. */
export interface TopCategoriesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const TOP_CATEGORIES_DEFAULTS: TopCategoriesOptions = {
  title: 'Savings by area',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readTopCategoriesOptions(
  options: Partial<TopCategoriesOptions> = {},
): TopCategoriesOptions {
  const chosen = { ...TOP_CATEGORIES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

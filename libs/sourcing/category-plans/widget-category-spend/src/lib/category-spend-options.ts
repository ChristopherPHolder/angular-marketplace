/** What a market can choose about this widget. */
export interface CategorySpendOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CATEGORY_SPEND_DEFAULTS: CategorySpendOptions = {
  title: 'Listings by category',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCategorySpendOptions(
  options: Partial<CategorySpendOptions> = {},
): CategorySpendOptions {
  const chosen = { ...CATEGORY_SPEND_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

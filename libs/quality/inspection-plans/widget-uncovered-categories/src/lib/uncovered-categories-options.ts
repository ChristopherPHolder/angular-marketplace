/** What a market can choose about this widget. */
export interface UncoveredCategoriesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const UNCOVERED_CATEGORIES_DEFAULTS: UncoveredCategoriesOptions = {
  title: 'Categories to cover',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readUncoveredCategoriesOptions(
  options: Partial<UncoveredCategoriesOptions> = {},
): UncoveredCategoriesOptions {
  const chosen = { ...UNCOVERED_CATEGORIES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

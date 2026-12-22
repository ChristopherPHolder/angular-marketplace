/** What a market can choose about this widget. */
export interface CategoryGridOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CATEGORY_GRID_DEFAULTS: CategoryGridOptions = {
  title: 'Look around',
  count: 8,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCategoryGridOptions(
  options: Partial<CategoryGridOptions> = {},
): CategoryGridOptions {
  const chosen = { ...CATEGORY_GRID_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

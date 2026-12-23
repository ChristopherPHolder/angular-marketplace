/** One line in the studio. */
export interface CategoryGapsPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface CategoryGapsOptions {
  readonly title: string;
  readonly rows: readonly CategoryGapsPoint[];
}

export const CATEGORY_GAPS_DEFAULTS: CategoryGapsOptions = {
  title: 'Category gaps',
  rows: [
    {
      label: 'Garden tools',
      value: 3120,
    },
    {
      label: 'Vintage audio',
      value: 2240,
    },
    {
      label: 'Children’s bikes',
      value: 1810,
    },
    {
      label: 'Board games',
      value: 940,
    },
  ],
};

/** Fills the gaps. */
export function readCategoryGapsOptions(
  options: Partial<CategoryGapsOptions> = {},
): CategoryGapsOptions {
  return { ...CATEGORY_GAPS_DEFAULTS, ...options };
}

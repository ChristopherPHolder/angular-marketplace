/** What a market can choose about this widget. */
export interface OpenCategoriesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const OPEN_CATEGORIES_DEFAULTS: OpenCategoriesOptions = {
  title: 'Categories to sell in',
  count: 8,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readOpenCategoriesOptions(
  options: Partial<OpenCategoriesOptions> = {},
): OpenCategoriesOptions {
  const chosen = { ...OPEN_CATEGORIES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

/** What a market can choose about this widget. */
export interface CategoryMenuOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CATEGORY_MENU_DEFAULTS: CategoryMenuOptions = {
  title: 'Categories',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readCategoryMenuOptions(
  options: Partial<CategoryMenuOptions> = {},
): CategoryMenuOptions {
  return { ...CATEGORY_MENU_DEFAULTS, ...options };
}

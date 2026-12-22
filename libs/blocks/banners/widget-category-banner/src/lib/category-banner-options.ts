/** What a market can choose about this widget. */
export interface CategoryBannerOptions {
  readonly category: string;
  readonly spots: readonly string[];
  readonly whenEmpty: 'hide' | 'say';
}

export const CATEGORY_BANNER_DEFAULTS: CategoryBannerOptions = {
  category: '',
  spots: [
    '22 34',
    '58 22',
    '74 62',
    '34 72',
    '88 34',
    '12 78',
    '50 48',
    '64 84',
  ],
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readCategoryBannerOptions(
  options: Partial<CategoryBannerOptions> = {},
): CategoryBannerOptions {
  return { ...CATEGORY_BANNER_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface RecentlyChangedItemsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RECENTLY_CHANGED_ITEMS_DEFAULTS: RecentlyChangedItemsOptions = {
  title: 'Changed recently',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRecentlyChangedItemsOptions(
  options: Partial<RecentlyChangedItemsOptions> = {},
): RecentlyChangedItemsOptions {
  const chosen = { ...RECENTLY_CHANGED_ITEMS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

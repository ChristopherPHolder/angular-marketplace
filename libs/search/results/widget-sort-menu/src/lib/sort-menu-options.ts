/** What a market can choose about this widget. */
export interface SortMenuOptions {
  readonly label: string;
}

export const SORT_MENU_DEFAULTS: SortMenuOptions = {
  label: 'Order',
};

/** Fills the gaps. */
export function readSortMenuOptions(
  options: Partial<SortMenuOptions> = {},
): SortMenuOptions {
  return { ...SORT_MENU_DEFAULTS, ...options };
}

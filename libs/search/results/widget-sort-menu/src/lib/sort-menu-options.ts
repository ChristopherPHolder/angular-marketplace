/** What a market can choose about this widget. */
export interface SortMenuOptions {
  readonly label: string;
  /** Whether people can also start with what has been there longest. */
  readonly oldest: boolean;
}

export const SORT_MENU_DEFAULTS: SortMenuOptions = {
  label: 'Order',
  oldest: false,
};

/** Fills the gaps. */
export function readSortMenuOptions(
  options: Partial<SortMenuOptions> = {},
): SortMenuOptions {
  return { ...SORT_MENU_DEFAULTS, ...options };
}

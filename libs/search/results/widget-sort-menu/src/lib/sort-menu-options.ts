/** What a market can choose about this widget. */
export interface SortMenuOptions {
  readonly label: string;
  /** Whether people can also start with what has been there longest. */
  readonly oldest: boolean;
  /** Whether people can switch between a grid and a list. A result grid follows. */
  readonly looks: boolean;
  /** Says how many there are. As a `heading` it is the title of the page. */
  readonly count: 'none' | 'text' | 'heading';
}

export const SORT_MENU_DEFAULTS: SortMenuOptions = {
  label: 'Sort by',
  oldest: false,
  looks: false,
  count: 'none',
};

/** Fills the gaps. */
export function readSortMenuOptions(
  options: Partial<SortMenuOptions> = {},
): SortMenuOptions {
  return { ...SORT_MENU_DEFAULTS, ...options };
}

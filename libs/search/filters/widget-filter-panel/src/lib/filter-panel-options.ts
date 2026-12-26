/** What a market can choose about this widget. */
export interface FilterPanelOptions {
  readonly title: string;
  /**
   * What it asks after the type, in this order: attributes of the catalog,
   * `price` and `currency`. The price and then all of them without it.
   */
  readonly asks: readonly string[];
  /** Says behind each option how many there are. */
  readonly counts: boolean;
}

export const FILTER_PANEL_DEFAULTS: FilterPanelOptions = {
  title: 'Filters',
  asks: [],
  counts: false,
};

/** Fills the gaps. */
export function readFilterPanelOptions(
  options: Partial<FilterPanelOptions> = {},
): FilterPanelOptions {
  return { ...FILTER_PANEL_DEFAULTS, ...options };
}

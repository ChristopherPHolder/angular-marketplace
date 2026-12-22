/** What a market can choose about this widget. */
export interface FilterPanelOptions {
  readonly title: string;
}

export const FILTER_PANEL_DEFAULTS: FilterPanelOptions = {
  title: 'Filters',
};

/** Fills the gaps. */
export function readFilterPanelOptions(
  options: Partial<FilterPanelOptions> = {},
): FilterPanelOptions {
  return { ...FILTER_PANEL_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface SalesTodayOptions {
  readonly title: string;
}

export const SALES_TODAY_DEFAULTS: SalesTodayOptions = { title: 'Today' };

/** Fills the gaps. */
export function readSalesTodayOptions(
  options: Partial<SalesTodayOptions> = {},
): SalesTodayOptions {
  return { ...SALES_TODAY_DEFAULTS, ...options };
}

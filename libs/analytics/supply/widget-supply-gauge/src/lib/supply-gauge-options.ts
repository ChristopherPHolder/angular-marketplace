/** What a market can choose about this widget. */
export interface SupplyGaugeOptions {
  readonly title: string;
  readonly period: 'last-7-days' | 'last-30-days' | 'last-90-days';
}

export const SUPPLY_GAUGE_DEFAULTS: SupplyGaugeOptions = {
  title: 'New listings',
  period: 'last-30-days',
};

/** Fills the gaps. */
export function readSupplyGaugeOptions(
  options: Partial<SupplyGaugeOptions> = {},
): SupplyGaugeOptions {
  return { ...SUPPLY_GAUGE_DEFAULTS, ...options };
}

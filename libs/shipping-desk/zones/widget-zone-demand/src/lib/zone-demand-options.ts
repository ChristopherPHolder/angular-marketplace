/** What a market can choose about this widget. */
export interface ZoneDemandOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const ZONE_DEMAND_DEFAULTS: ZoneDemandOptions = {
  title: 'Lead time by zone',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readZoneDemandOptions(
  options: Partial<ZoneDemandOptions> = {},
): ZoneDemandOptions {
  return { ...ZONE_DEMAND_DEFAULTS, ...options };
}

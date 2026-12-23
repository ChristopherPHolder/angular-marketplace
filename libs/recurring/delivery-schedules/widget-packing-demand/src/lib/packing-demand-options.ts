/** What a market can choose about this widget. */
export interface PackingDemandOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PACKING_DEMAND_DEFAULTS: PackingDemandOptions = {
  title: 'Shipments by carrier',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPackingDemandOptions(
  options: Partial<PackingDemandOptions> = {},
): PackingDemandOptions {
  const chosen = { ...PACKING_DEMAND_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

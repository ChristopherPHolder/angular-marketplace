/** What a market can choose about this widget. */
export interface StaleCostsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const STALE_COSTS_DEFAULTS: StaleCostsOptions = {
  title: 'Costs to confirm',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readStaleCostsOptions(
  options: Partial<StaleCostsOptions> = {},
): StaleCostsOptions {
  const chosen = { ...STALE_COSTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

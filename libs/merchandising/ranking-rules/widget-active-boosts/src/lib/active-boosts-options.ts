/** What a market can choose about this widget. */
export interface ActiveBoostsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ACTIVE_BOOSTS_DEFAULTS: ActiveBoostsOptions = {
  title: 'Boosts in force',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readActiveBoostsOptions(
  options: Partial<ActiveBoostsOptions> = {},
): ActiveBoostsOptions {
  const chosen = { ...ACTIVE_BOOSTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

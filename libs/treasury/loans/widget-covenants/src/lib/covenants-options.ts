/** What a market can choose about this widget. */
export interface CovenantsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const COVENANTS_DEFAULTS: CovenantsOptions = {
  title: 'Covenants to keep',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCovenantsOptions(
  options: Partial<CovenantsOptions> = {},
): CovenantsOptions {
  const chosen = { ...COVENANTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

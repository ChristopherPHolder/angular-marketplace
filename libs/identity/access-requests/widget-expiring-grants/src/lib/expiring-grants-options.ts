/** What a market can choose about this widget. */
export interface ExpiringGrantsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPIRING_GRANTS_DEFAULTS: ExpiringGrantsOptions = {
  title: 'Expiring grants',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readExpiringGrantsOptions(
  options: Partial<ExpiringGrantsOptions> = {},
): ExpiringGrantsOptions {
  const chosen = { ...EXPIRING_GRANTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

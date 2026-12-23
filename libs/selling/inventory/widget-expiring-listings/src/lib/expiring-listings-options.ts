/** What a market can choose about this widget. */
export interface ExpiringListingsOptions {
  readonly title: string;
  /** How many days ahead it looks. */
  readonly days: number;
  /** How many more days a click gives. */
  readonly extendBy: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPIRING_LISTINGS_DEFAULTS: ExpiringListingsOptions = {
  title: 'Ending soon',
  days: 7,
  extendBy: 14,
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readExpiringListingsOptions(
  options: Partial<ExpiringListingsOptions> = {},
): ExpiringListingsOptions {
  return { ...EXPIRING_LISTINGS_DEFAULTS, ...options };
}

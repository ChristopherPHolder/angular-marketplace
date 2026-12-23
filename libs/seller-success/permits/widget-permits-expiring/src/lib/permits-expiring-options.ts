/** What a market can choose about this widget. */
export interface PermitsExpiringOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const PERMITS_EXPIRING_DEFAULTS: PermitsExpiringOptions = {
  title: 'Permits running out',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readPermitsExpiringOptions(
  options: Partial<PermitsExpiringOptions> = {},
): PermitsExpiringOptions {
  const chosen = { ...PERMITS_EXPIRING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

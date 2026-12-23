/** What a market can choose about this widget. */
export interface ExpiringAccessOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPIRING_ACCESS_DEFAULTS: ExpiringAccessOptions = {
  title: 'Access ending',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readExpiringAccessOptions(
  options: Partial<ExpiringAccessOptions> = {},
): ExpiringAccessOptions {
  const chosen = { ...EXPIRING_ACCESS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

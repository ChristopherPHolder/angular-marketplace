/** What a market can choose about this widget. */
export interface ExpiringBadgesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPIRING_BADGES_DEFAULTS: ExpiringBadgesOptions = {
  title: 'Badges to renew',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readExpiringBadgesOptions(
  options: Partial<ExpiringBadgesOptions> = {},
): ExpiringBadgesOptions {
  const chosen = { ...EXPIRING_BADGES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

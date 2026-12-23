/** What a market can choose about this widget. */
export interface ExpiringHoldsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPIRING_HOLDS_DEFAULTS: ExpiringHoldsOptions = {
  title: 'Holds about to end',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readExpiringHoldsOptions(
  options: Partial<ExpiringHoldsOptions> = {},
): ExpiringHoldsOptions {
  const chosen = { ...EXPIRING_HOLDS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

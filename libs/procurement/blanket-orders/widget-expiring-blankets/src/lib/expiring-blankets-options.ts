/** What a market can choose about this widget. */
export interface ExpiringBlanketsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPIRING_BLANKETS_DEFAULTS: ExpiringBlanketsOptions = {
  title: 'Blanket orders that end soon',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readExpiringBlanketsOptions(
  options: Partial<ExpiringBlanketsOptions> = {},
): ExpiringBlanketsOptions {
  const chosen = { ...EXPIRING_BLANKETS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

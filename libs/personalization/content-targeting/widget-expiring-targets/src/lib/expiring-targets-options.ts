/** What a market can choose about this widget. */
export interface ExpiringTargetsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPIRING_TARGETS_DEFAULTS: ExpiringTargetsOptions = {
  title: 'Coming up',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readExpiringTargetsOptions(
  options: Partial<ExpiringTargetsOptions> = {},
): ExpiringTargetsOptions {
  const chosen = { ...EXPIRING_TARGETS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

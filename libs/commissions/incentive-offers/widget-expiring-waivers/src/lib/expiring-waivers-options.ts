/** What a market can choose about this widget. */
export interface ExpiringWaiversOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXPIRING_WAIVERS_DEFAULTS: ExpiringWaiversOptions = {
  title: 'Expiring waivers',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readExpiringWaiversOptions(
  options: Partial<ExpiringWaiversOptions> = {},
): ExpiringWaiversOptions {
  const chosen = { ...EXPIRING_WAIVERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

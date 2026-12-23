/** What a market can choose about this widget. */
export interface RisingInterestsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RISING_INTERESTS_DEFAULTS: RisingInterestsOptions = {
  title: 'Rising interests',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRisingInterestsOptions(
  options: Partial<RisingInterestsOptions> = {},
): RisingInterestsOptions {
  const chosen = { ...RISING_INTERESTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

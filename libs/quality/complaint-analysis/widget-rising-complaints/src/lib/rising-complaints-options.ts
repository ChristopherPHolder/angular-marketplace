/** What a market can choose about this widget. */
export interface RisingComplaintsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RISING_COMPLAINTS_DEFAULTS: RisingComplaintsOptions = {
  title: 'Complaints by topic',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRisingComplaintsOptions(
  options: Partial<RisingComplaintsOptions> = {},
): RisingComplaintsOptions {
  const chosen = { ...RISING_COMPLAINTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}

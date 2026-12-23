/** What a market can choose about this widget. */
export interface LowAvailabilityOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const LOW_AVAILABILITY_DEFAULTS: LowAvailabilityOptions = {
  title: 'Low availability',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readLowAvailabilityOptions(
  options: Partial<LowAvailabilityOptions> = {},
): LowAvailabilityOptions {
  const chosen = { ...LOW_AVAILABILITY_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

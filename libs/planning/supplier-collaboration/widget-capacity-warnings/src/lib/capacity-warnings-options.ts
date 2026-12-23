/** What a market can choose about this widget. */
export interface CapacityWarningsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CAPACITY_WARNINGS_DEFAULTS: CapacityWarningsOptions = {
  title: 'Capacity warnings',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCapacityWarningsOptions(
  options: Partial<CapacityWarningsOptions> = {},
): CapacityWarningsOptions {
  const chosen = { ...CAPACITY_WARNINGS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}

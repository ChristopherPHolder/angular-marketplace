/** What a market can choose about this widget. */
export interface CapacityGapOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CAPACITY_GAP_DEFAULTS: CapacityGapOptions = {
  title: 'Readiness',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readCapacityGapOptions(
  options: Partial<CapacityGapOptions> = {},
): CapacityGapOptions {
  return { ...CAPACITY_GAP_DEFAULTS, ...options };
}

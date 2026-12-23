/** What a market can choose about this widget. */
export interface CapacityLeftOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CAPACITY_LEFT_DEFAULTS: CapacityLeftOptions = {
  title: 'Capacity with insurers',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readCapacityLeftOptions(
  options: Partial<CapacityLeftOptions> = {},
): CapacityLeftOptions {
  return { ...CAPACITY_LEFT_DEFAULTS, ...options };
}

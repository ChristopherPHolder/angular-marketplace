/** What a market can choose about this widget. */
export interface CapacityTodayOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CAPACITY_TODAY_DEFAULTS: CapacityTodayOptions = {
  title: 'Load by place',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readCapacityTodayOptions(
  options: Partial<CapacityTodayOptions> = {},
): CapacityTodayOptions {
  return { ...CAPACITY_TODAY_DEFAULTS, ...options };
}

/** What a market can choose about this widget. */
export interface TimeSlotsOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const TIME_SLOTS_DEFAULTS: TimeSlotsOptions = {
  title: 'Pick a time',
  attribute: 'free-times',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readTimeSlotsOptions(
  options: Partial<TimeSlotsOptions> = {},
): TimeSlotsOptions {
  return { ...TIME_SLOTS_DEFAULTS, ...options };
}

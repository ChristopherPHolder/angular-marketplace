/** One of a few answers. The label is in English, for the `text` pipe. */
export interface CarrierOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type CarrierStatus = 'setup' | 'active' | 'paused' | 'ended';

/** In the order things usually go. */
export const CARRIER_STATUSES: readonly CarrierOption<CarrierStatus>[] = [
  { value: 'setup', label: 'Being set up', tone: 'neutral' },
  { value: 'active', label: 'In use', tone: 'success' },
  { value: 'paused', label: 'Paused', tone: 'warning' },
  { value: 'ended', label: 'Ended', tone: 'neutral' },
];

/** How to show an answer: `carrierOption(CARRIER_STATUSES, carrier.status)`. */
export function carrierOption<Value extends string>(
  options: readonly CarrierOption<Value>[],
  value: Value,
): CarrierOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}

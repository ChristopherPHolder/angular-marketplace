/** One of a few answers. The label is in English, for the `text` pipe. */
export interface DeliveryAreaOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type DeliveryAreaStatus = 'active' | 'paused';

/** In the order things usually go. */
export const DELIVERY_AREA_STATUSES: readonly DeliveryAreaOption<DeliveryAreaStatus>[] =
  [
    { value: 'active', label: 'Served', tone: 'success' },
    { value: 'paused', label: 'Paused', tone: 'warning' },
  ];

/** How to show an answer: `deliveryAreaOption(DELIVERY_AREA_STATUSES, deliveryArea.status)`. */
export function deliveryAreaOption<Value extends string>(
  options: readonly DeliveryAreaOption<Value>[],
  value: Value,
): DeliveryAreaOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}

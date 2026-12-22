/** One of a few answers. The label is in English, for the `text` pipe. */
export interface ShipmentOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type ShipmentStatus =
  | 'preparing'
  | 'sent'
  | 'delayed'
  | 'out-for-delivery'
  | 'delivered'
  | 'returned'
  | 'lost'
  | 'cancelled';

/** In the order things usually go. */
export const SHIPMENT_STATUSES: readonly ShipmentOption<ShipmentStatus>[] = [
  { value: 'preparing', label: 'Being prepared', tone: 'neutral' },
  { value: 'sent', label: 'On its way', tone: 'primary' },
  { value: 'delayed', label: 'Delayed', tone: 'warning' },
  { value: 'out-for-delivery', label: 'Arrives today', tone: 'primary' },
  { value: 'delivered', label: 'Delivered', tone: 'success' },
  { value: 'returned', label: 'Sent back', tone: 'warning' },
  { value: 'lost', label: 'Lost', tone: 'danger' },
  { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
];

export type ShipmentDirection = 'outbound' | 'return';

export const SHIPMENT_DIRECTION_OPTIONS: readonly ShipmentOption<ShipmentDirection>[] =
  [
    { value: 'outbound', label: 'To the buyer', tone: 'neutral' },
    { value: 'return', label: 'Coming back', tone: 'warning' },
  ];

/** How to show an answer: `shipmentOption(SHIPMENT_STATUSES, shipment.status)`. */
export function shipmentOption<Value extends string>(
  options: readonly ShipmentOption<Value>[],
  value: Value,
): ShipmentOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}

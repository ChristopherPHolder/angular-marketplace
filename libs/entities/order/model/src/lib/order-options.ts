/** One of a few answers. The label is in English, for the `text` pipe. */
export interface OrderOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type OrderStatus =
  | 'placed'
  | 'paid'
  | 'preparing'
  | 'ready'
  | 'shipped'
  | 'delivered'
  | 'returned'
  | 'cancelled';

/** In the order things usually go. */
export const ORDER_STATUSES: readonly OrderOption<OrderStatus>[] = [
  { value: 'placed', label: 'Ordered', tone: 'neutral' },
  { value: 'paid', label: 'Paid', tone: 'primary' },
  { value: 'preparing', label: 'Being prepared', tone: 'primary' },
  { value: 'ready', label: 'Ready for pickup', tone: 'warning' },
  { value: 'shipped', label: 'On its way', tone: 'primary' },
  { value: 'delivered', label: 'Delivered', tone: 'success' },
  { value: 'returned', label: 'Returned', tone: 'warning' },
  { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
];

export type OrderDeliveryMode = 'parcel' | 'freight' | 'pickup' | 'digital';

export const ORDER_DELIVERY_MODE_OPTIONS: readonly OrderOption<OrderDeliveryMode>[] =
  [
    { value: 'parcel', label: 'Parcel', tone: 'neutral' },
    { value: 'freight', label: 'Freight', tone: 'neutral' },
    { value: 'pickup', label: 'Pickup', tone: 'success' },
    { value: 'digital', label: 'Download', tone: 'primary' },
  ];

/** How to show an answer: `orderOption(ORDER_STATUSES, order.status)`. */
export function orderOption<Value extends string>(
  options: readonly OrderOption<Value>[],
  value: Value,
): OrderOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}

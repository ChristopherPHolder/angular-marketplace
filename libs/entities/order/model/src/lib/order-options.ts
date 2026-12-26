import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const ORDER_STATUSES = [
  {
    value: 'placed',
    label: 'Ordered',
    tone: 'neutral',
    next: ['paid', 'cancelled'],
    isOpen: true,
  },
  {
    value: 'paid',
    label: 'Paid',
    tone: 'primary',
    next: ['preparing', 'cancelled'],
    isOpen: true,
    step: 'Mark as paid',
  },
  {
    value: 'preparing',
    label: 'Being prepared',
    tone: 'primary',
    next: ['shipped', 'ready', 'cancelled'],
    isOpen: true,
    step: 'Start preparing',
  },
  {
    value: 'ready',
    label: 'Ready for pickup',
    tone: 'warning',
    next: ['delivered', 'cancelled'],
    isOpen: true,
    step: 'Ready for pickup',
  },
  {
    value: 'shipped',
    label: 'On its way',
    tone: 'primary',
    next: ['delivered'],
    isOpen: true,
    step: 'Mark as sent',
  },
  {
    value: 'delivered',
    label: 'Delivered',
    tone: 'success',
    next: ['returned'],
    step: 'Mark as delivered',
  },
  {
    value: 'returned',
    label: 'Returned',
    tone: 'warning',
    next: [],
    step: 'Send it back',
  },
  {
    value: 'cancelled',
    label: 'Cancelled',
    tone: 'neutral',
    next: [],
    step: 'Cancel',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type OrderStatus = ChoiceIn<typeof ORDER_STATUSES>;

export const ORDER_DELIVERY_MODE_OPTIONS = [
  { value: 'parcel', label: 'Parcel', tone: 'neutral' },
  { value: 'freight', label: 'Freight', tone: 'neutral' },
  { value: 'pickup', label: 'Pickup', tone: 'success' },
  { value: 'digital', label: 'Download', tone: 'primary' },
] as const satisfies readonly KindChoice[];

export type OrderDeliveryMode = ChoiceIn<typeof ORDER_DELIVERY_MODE_OPTIONS>;

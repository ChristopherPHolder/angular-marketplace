import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const SHIPMENT_STATUSES = [
  {
    value: 'preparing',
    label: 'Being prepared',
    tone: 'neutral',
    next: ['sent', 'cancelled'],
    isOpen: true,
    step: 'Start preparing',
  },
  {
    value: 'sent',
    label: 'On its way',
    tone: 'primary',
    next: ['out-for-delivery', 'delayed', 'returned'],
    isOpen: true,
    step: 'Mark as sent',
  },
  {
    value: 'delayed',
    label: 'Delayed',
    tone: 'warning',
    next: ['out-for-delivery', 'returned', 'lost'],
    isOpen: true,
  },
  {
    value: 'out-for-delivery',
    label: 'Arrives today',
    tone: 'primary',
    next: ['delivered', 'delayed', 'returned'],
    isOpen: true,
  },
  {
    value: 'delivered',
    label: 'Delivered',
    tone: 'success',
    next: [],
    step: 'Mark as delivered',
  },
  {
    value: 'returned',
    label: 'Sent back',
    tone: 'warning',
    next: [],
    step: 'Send it back',
  },
  { value: 'lost', label: 'Lost', tone: 'danger', next: [] },
  {
    value: 'cancelled',
    label: 'Cancelled',
    tone: 'neutral',
    next: [],
    step: 'Cancel',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type ShipmentStatus = ChoiceIn<typeof SHIPMENT_STATUSES>;

export const SHIPMENT_DIRECTION_OPTIONS = [
  { value: 'outbound', label: 'To the buyer', tone: 'neutral' },
  { value: 'return', label: 'Coming back', tone: 'warning' },
] as const satisfies readonly KindChoice[];

export type ShipmentDirection = ChoiceIn<typeof SHIPMENT_DIRECTION_OPTIONS>;

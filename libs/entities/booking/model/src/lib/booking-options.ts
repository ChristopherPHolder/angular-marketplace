import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const BOOKING_STATUSES = [
  {
    value: 'requested',
    label: 'Requested',
    tone: 'warning',
    next: ['confirmed', 'declined', 'cancelled'],
    isOpen: true,
  },
  {
    value: 'confirmed',
    label: 'Confirmed',
    tone: 'success',
    next: ['completed', 'cancelled', 'missed'],
    isOpen: true,
    step: 'Confirm',
  },
  {
    value: 'completed',
    label: 'Completed',
    tone: 'neutral',
    next: [],
    step: 'Mark as done',
  },
  {
    value: 'declined',
    label: 'Declined',
    tone: 'danger',
    next: [],
    step: 'Decline',
    isFinal: true,
  },
  {
    value: 'cancelled',
    label: 'Cancelled',
    tone: 'neutral',
    next: [],
    step: 'Cancel',
    isFinal: true,
  },
  {
    value: 'missed',
    label: 'Nobody came',
    tone: 'danger',
    next: [],
    step: 'Mark as missed',
  },
] as const satisfies readonly KindStatus[];

export type BookingStatus = ChoiceIn<typeof BOOKING_STATUSES>;

export const BOOKING_KIND_OPTIONS = [
  { value: 'viewing', label: 'Viewing', tone: 'primary' },
  { value: 'reservation', label: 'Reservation', tone: 'warning' },
  { value: 'stay', label: 'Stay', tone: 'neutral' },
  { value: 'appointment', label: 'Appointment', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type BookingKind = ChoiceIn<typeof BOOKING_KIND_OPTIONS>;

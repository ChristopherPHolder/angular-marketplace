import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const TICKET_STATUSES = [
  {
    value: 'reserved',
    label: 'Held for a moment',
    tone: 'warning',
    next: ['valid', 'cancelled'],
    isOpen: true,
  },
  {
    value: 'valid',
    label: 'Valid',
    tone: 'success',
    next: ['inside', 'offered', 'cancelled'],
    isOpen: true,
    step: 'Accept as valid',
  },
  {
    value: 'offered',
    label: 'For resale',
    tone: 'primary',
    next: ['valid', 'cancelled'],
    isOpen: true,
    step: 'Offer it',
  },
  { value: 'inside', label: 'Inside', tone: 'success', next: ['outside'] },
  { value: 'outside', label: 'Went out', tone: 'neutral', next: ['inside'] },
  {
    value: 'cancelled',
    label: 'Cancelled',
    tone: 'danger',
    next: [],
    step: 'Cancel',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type TicketStatus = ChoiceIn<typeof TICKET_STATUSES>;

export const TICKET_CHANNEL_OPTIONS = [
  { value: 'online', label: 'Online', tone: 'primary' },
  { value: 'door', label: 'At the door', tone: 'warning' },
  { value: 'guest', label: 'Guest list', tone: 'success' },
  { value: 'season', label: 'Season ticket', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type TicketChannel = ChoiceIn<typeof TICKET_CHANNEL_OPTIONS>;

export const TICKET_PAID_WITH_OPTIONS = [
  { value: 'cash', label: 'Cash', tone: 'neutral' },
  { value: 'card', label: 'Card', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type TicketPaidWith = ChoiceIn<typeof TICKET_PAID_WITH_OPTIONS>;

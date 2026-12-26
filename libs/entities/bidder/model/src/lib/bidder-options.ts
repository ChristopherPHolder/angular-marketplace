import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const BIDDER_STATUSES = [
  {
    value: 'registered',
    label: 'To check',
    tone: 'warning',
    next: ['approved', 'refused'],
    isOpen: true,
  },
  {
    value: 'approved',
    label: 'May bid',
    tone: 'success',
    next: ['blocked'],
    isOpen: true,
    step: 'Approve',
  },
  {
    value: 'refused',
    label: 'Refused',
    tone: 'neutral',
    next: ['approved'],
    step: 'Refuse',
  },
  {
    value: 'blocked',
    label: 'Blocked',
    tone: 'danger',
    next: ['approved'],
    step: 'Block',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type BidderStatus = ChoiceIn<typeof BIDDER_STATUSES>;

export const BIDDER_WAY_OPTIONS = [
  { value: 'online', label: 'Online', tone: 'primary' },
  { value: 'room', label: 'In the room', tone: 'neutral' },
  { value: 'phone', label: 'By phone', tone: 'neutral' },
  { value: 'written', label: 'In writing', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type BidderWay = ChoiceIn<typeof BIDDER_WAY_OPTIONS>;

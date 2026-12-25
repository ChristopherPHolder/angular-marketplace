import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const AUCTION_SALE_STATUSES = [
  {
    value: 'planned',
    label: 'Planned',
    tone: 'neutral',
    next: ['open', 'cancelled'],
    isOpen: true,
    step: 'Plan it',
  },
  {
    value: 'open',
    label: 'Open for bids',
    tone: 'success',
    next: ['closed', 'cancelled'],
    isOpen: true,
    step: 'Open again',
  },
  {
    value: 'closed',
    label: 'Closed',
    tone: 'primary',
    next: ['settled'],
    isOpen: true,
    step: 'Close',
    isFinal: true,
  },
  {
    value: 'settled',
    label: 'Settled',
    tone: 'neutral',
    next: [],
    step: 'Settle',
  },
  {
    value: 'cancelled',
    label: 'Cancelled',
    tone: 'danger',
    next: [],
    step: 'Cancel',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type AuctionSaleStatus = ChoiceIn<typeof AUCTION_SALE_STATUSES>;

export const AUCTION_SALE_KIND_OPTIONS = [
  { value: 'online', label: 'Online', tone: 'primary' },
  { value: 'room', label: 'In the room', tone: 'neutral' },
  { value: 'both', label: 'Room and online', tone: 'success' },
] as const satisfies readonly KindChoice[];

export type AuctionSaleKind = ChoiceIn<typeof AUCTION_SALE_KIND_OPTIONS>;

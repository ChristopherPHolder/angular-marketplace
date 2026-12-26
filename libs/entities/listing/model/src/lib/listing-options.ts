import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const LISTING_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['review'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'review',
    label: 'In review',
    tone: 'warning',
    next: ['live', 'rejected', 'draft'],
    isOpen: true,
    step: 'Send for review',
  },
  {
    value: 'live',
    label: 'Live',
    tone: 'success',
    next: ['reserved', 'paused', 'sold', 'expired', 'rejected'],
    isOpen: true,
    step: 'Put it online',
  },
  {
    value: 'reserved',
    label: 'Reserved',
    tone: 'warning',
    next: ['live', 'sold', 'expired', 'rejected'],
    isOpen: true,
  },
  {
    value: 'paused',
    label: 'Paused',
    tone: 'neutral',
    next: ['live', 'draft', 'rejected'],
    isOpen: true,
    step: 'Pause',
  },
  {
    value: 'sold',
    label: 'Sold',
    tone: 'neutral',
    next: [],
    step: 'Mark as sold',
  },
  {
    value: 'expired',
    label: 'Expired',
    tone: 'neutral',
    next: ['live', 'draft'],
    step: 'Mark as expired',
  },
  {
    value: 'rejected',
    label: 'Rejected',
    tone: 'danger',
    next: ['draft'],
    step: 'Reject',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type ListingStatus = ChoiceIn<typeof LISTING_STATUSES>;

export const LISTING_PER_OPTIONS = [
  { value: 'once', label: 'Once', tone: 'neutral' },
  { value: 'hour', label: 'Hour', tone: 'neutral' },
  { value: 'night', label: 'Night', tone: 'neutral' },
  { value: 'week', label: 'Week', tone: 'neutral' },
  { value: 'month', label: 'Month', tone: 'neutral' },
  { value: 'year', label: 'Year', tone: 'neutral' },
  { value: 'kilogram', label: 'Kilogram', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type ListingPer = ChoiceIn<typeof LISTING_PER_OPTIONS>;

export const LISTING_SALE_MODE_OPTIONS = [
  { value: 'fixed-price', label: 'Fixed price', tone: 'primary' },
  { value: 'offers', label: 'Offers welcome', tone: 'success' },
  { value: 'auction', label: 'Auction', tone: 'warning' },
  { value: 'rental', label: 'Rental', tone: 'neutral' },
  { value: 'booking', label: 'Booking', tone: 'neutral' },
  { value: 'contact', label: 'On request', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type ListingSaleMode = ChoiceIn<typeof LISTING_SALE_MODE_OPTIONS>;

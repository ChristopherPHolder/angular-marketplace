import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const VENUE_EVENT_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['announced', 'on-sale', 'cancelled'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'announced',
    label: 'Announced',
    tone: 'primary',
    next: ['on-sale', 'cancelled'],
    isOpen: true,
  },
  {
    value: 'on-sale',
    label: 'On sale',
    tone: 'success',
    next: ['paused', 'over', 'cancelled'],
    isOpen: true,
  },
  {
    value: 'paused',
    label: 'Not on sale right now',
    tone: 'warning',
    next: ['on-sale', 'over', 'cancelled'],
    isOpen: true,
    step: 'Pause',
  },
  { value: 'over', label: 'Over', tone: 'neutral', next: [] },
  {
    value: 'cancelled',
    label: 'Cancelled',
    tone: 'danger',
    next: [],
    step: 'Cancel',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type VenueEventStatus = ChoiceIn<typeof VENUE_EVENT_STATUSES>;

export const VENUE_EVENT_KIND_OPTIONS = [
  { value: 'concert', label: 'Concert', tone: 'primary' },
  { value: 'theatre', label: 'Theatre', tone: 'neutral' },
  { value: 'conference', label: 'Conference', tone: 'warning' },
  { value: 'fair', label: 'Fair', tone: 'success' },
  { value: 'sport', label: 'Sport', tone: 'neutral' },
  { value: 'party', label: 'Party', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type VenueEventKind = ChoiceIn<typeof VENUE_EVENT_KIND_OPTIONS>;

export const PLACE_HOLD_REASON_OPTIONS = [
  { value: 'guests', label: 'Guests', tone: 'neutral' },
  { value: 'press', label: 'Press', tone: 'neutral' },
  { value: 'technology', label: 'Technology', tone: 'neutral' },
  { value: 'sponsor', label: 'Sponsor', tone: 'neutral' },
  { value: 'sale', label: 'Sold later', tone: 'neutral' },
  { value: 'other', label: 'Another reason', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type PlaceHoldReason = ChoiceIn<typeof PLACE_HOLD_REASON_OPTIONS>;

import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const VENUE_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['open'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'open',
    label: 'Open',
    tone: 'success',
    next: ['closed'],
    step: 'Open again',
  },
  {
    value: 'closed',
    label: 'Closed',
    tone: 'warning',
    next: ['open'],
    step: 'Close',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type VenueStatus = ChoiceIn<typeof VENUE_STATUSES>;

export const VENUE_KIND_OPTIONS = [
  { value: 'theatre', label: 'Theatre', tone: 'primary' },
  { value: 'concert-hall', label: 'Concert hall', tone: 'neutral' },
  { value: 'arena', label: 'Arena', tone: 'warning' },
  { value: 'conference-center', label: 'Conference center', tone: 'neutral' },
  { value: 'open-air', label: 'Open air', tone: 'success' },
] as const satisfies readonly KindChoice[];

export type VenueKind = ChoiceIn<typeof VENUE_KIND_OPTIONS>;

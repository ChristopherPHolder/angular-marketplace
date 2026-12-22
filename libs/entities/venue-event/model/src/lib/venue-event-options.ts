/** One of a few answers. The label is in English, for the `text` pipe. */
export interface VenueEventOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type VenueEventStatus =
  | 'draft'
  | 'announced'
  | 'on-sale'
  | 'paused'
  | 'over'
  | 'cancelled';

/** In the order things usually go. */
export const VENUE_EVENT_STATUSES: readonly VenueEventOption<VenueEventStatus>[] =
  [
    { value: 'draft', label: 'Draft', tone: 'neutral' },
    { value: 'announced', label: 'Announced', tone: 'primary' },
    { value: 'on-sale', label: 'On sale', tone: 'success' },
    { value: 'paused', label: 'Not on sale right now', tone: 'warning' },
    { value: 'over', label: 'Over', tone: 'neutral' },
    { value: 'cancelled', label: 'Cancelled', tone: 'danger' },
  ];

export type VenueEventKind =
  | 'concert'
  | 'theatre'
  | 'conference'
  | 'fair'
  | 'sport'
  | 'party';

export const VENUE_EVENT_KIND_OPTIONS: readonly VenueEventOption<VenueEventKind>[] =
  [
    { value: 'concert', label: 'Concert', tone: 'primary' },
    { value: 'theatre', label: 'Theatre', tone: 'neutral' },
    { value: 'conference', label: 'Conference', tone: 'warning' },
    { value: 'fair', label: 'Fair', tone: 'success' },
    { value: 'sport', label: 'Sport', tone: 'neutral' },
    { value: 'party', label: 'Party', tone: 'neutral' },
  ];

export type PlaceHoldReason =
  | 'guests'
  | 'press'
  | 'technology'
  | 'sponsor'
  | 'sale'
  | 'other';

export const PLACE_HOLD_REASON_OPTIONS: readonly VenueEventOption<PlaceHoldReason>[] =
  [
    { value: 'guests', label: 'Guests', tone: 'neutral' },
    { value: 'press', label: 'Press', tone: 'neutral' },
    { value: 'technology', label: 'Technology', tone: 'neutral' },
    { value: 'sponsor', label: 'Sponsor', tone: 'neutral' },
    { value: 'sale', label: 'Sold later', tone: 'neutral' },
    { value: 'other', label: 'Another reason', tone: 'neutral' },
  ];

/** How to show an answer: `venueEventOption(VENUE_EVENT_STATUSES, venueEvent.status)`. */
export function venueEventOption<Value extends string>(
  options: readonly VenueEventOption<Value>[],
  value: Value,
): VenueEventOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}

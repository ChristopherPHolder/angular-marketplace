/** One of a few answers. The label is in English, for the `text` pipe. */
export interface VenueOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type VenueStatus = 'draft' | 'open' | 'closed';

/** In the order things usually go. */
export const VENUE_STATUSES: readonly VenueOption<VenueStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'open', label: 'Open', tone: 'success' },
  { value: 'closed', label: 'Closed', tone: 'warning' },
];

export type VenueKind =
  | 'theatre'
  | 'concert-hall'
  | 'arena'
  | 'conference-center'
  | 'open-air';

export const VENUE_KIND_OPTIONS: readonly VenueOption<VenueKind>[] = [
  { value: 'theatre', label: 'Theatre', tone: 'primary' },
  { value: 'concert-hall', label: 'Concert hall', tone: 'neutral' },
  { value: 'arena', label: 'Arena', tone: 'warning' },
  { value: 'conference-center', label: 'Conference center', tone: 'neutral' },
  { value: 'open-air', label: 'Open air', tone: 'success' },
];

/** How to show an answer: `venueOption(VENUE_STATUSES, venue.status)`. */
export function venueOption<Value extends string>(
  options: readonly VenueOption<Value>[],
  value: Value,
): VenueOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}

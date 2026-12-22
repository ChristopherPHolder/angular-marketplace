/** One of a few answers. The label is in English, for the `text` pipe. */
export interface ListingOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type ListingStatus =
  | 'draft'
  | 'review'
  | 'live'
  | 'reserved'
  | 'paused'
  | 'sold'
  | 'expired'
  | 'rejected';

/** In the order things usually go. */
export const LISTING_STATUSES: readonly ListingOption<ListingStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'review', label: 'In review', tone: 'warning' },
  { value: 'live', label: 'Live', tone: 'success' },
  { value: 'reserved', label: 'Reserved', tone: 'warning' },
  { value: 'paused', label: 'Paused', tone: 'neutral' },
  { value: 'sold', label: 'Sold', tone: 'neutral' },
  { value: 'expired', label: 'Expired', tone: 'neutral' },
  { value: 'rejected', label: 'Rejected', tone: 'danger' },
];

export type ListingPer =
  | 'once'
  | 'hour'
  | 'night'
  | 'week'
  | 'month'
  | 'year'
  | 'kilogram';

export const LISTING_PER_OPTIONS: readonly ListingOption<ListingPer>[] = [
  { value: 'once', label: 'Once', tone: 'neutral' },
  { value: 'hour', label: 'Hour', tone: 'neutral' },
  { value: 'night', label: 'Night', tone: 'neutral' },
  { value: 'week', label: 'Week', tone: 'neutral' },
  { value: 'month', label: 'Month', tone: 'neutral' },
  { value: 'year', label: 'Year', tone: 'neutral' },
  { value: 'kilogram', label: 'Kilogram', tone: 'neutral' },
];

export type ListingSaleMode =
  | 'fixed-price'
  | 'offers'
  | 'auction'
  | 'rental'
  | 'booking'
  | 'contact';

export const LISTING_SALE_MODE_OPTIONS: readonly ListingOption<ListingSaleMode>[] =
  [
    { value: 'fixed-price', label: 'Fixed price', tone: 'primary' },
    { value: 'offers', label: 'Offers welcome', tone: 'success' },
    { value: 'auction', label: 'Auction', tone: 'warning' },
    { value: 'rental', label: 'Rental', tone: 'neutral' },
    { value: 'booking', label: 'Booking', tone: 'neutral' },
    { value: 'contact', label: 'On request', tone: 'neutral' },
  ];

/** How to show an answer: `listingOption(LISTING_STATUSES, listing.status)`. */
export function listingOption<Value extends string>(
  options: readonly ListingOption<Value>[],
  value: Value,
): ListingOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}

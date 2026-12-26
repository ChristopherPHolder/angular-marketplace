import { describeKind } from '@marketplace/core/kinds/util';

import type { Booking } from './booking';
import { BOOKING_KIND_OPTIONS, BOOKING_STATUSES } from './booking-options';

/** Everything the shared views, pages, stores and sources know about bookings. */
export const BOOKING_KIND = describeKind<Booking>({
  name: 'booking',
  plural: 'bookings',
  label: 'Booking',
  labelMany: 'Bookings',
  icon: 'calendar',
  title: 'listingName',
  sort: 'startsAt',
  search: ['listingName', 'guestName', 'note', 'place'],
  statuses: BOOKING_STATUSES,
  way: ['requested', 'confirmed', 'completed'],
  look: {
    subtitle: 'guestName',
    amount: 'total',
    facts: ['kind', 'startsAt', 'people'],
    text: 'note',
    moment: 'startsAt',
    words: { name: 'note' },
    highlighted: ['startsAt', 'endsAt', 'people', 'place'],
  },
  fields: [
    {
      name: 'listingId',
      label: 'What',
      kind: 'reference',
      to: 'listing',
      nameField: 'listingName',
      home: 'listing/details',
    },
    {
      name: 'guestId',
      label: 'Booked by',
      kind: 'reference',
      to: 'user',
      nameField: 'guestName',
      isOwner: true,
    },
    {
      name: 'kind',
      label: 'Kind',
      kind: 'choice',
      options: BOOKING_KIND_OPTIONS,
      asks: 'never',
    },
    { name: 'startsAt', label: 'Starts', kind: 'date' },
    { name: 'endsAt', label: 'Ends', kind: 'date', asks: 'never' },
    { name: 'people', label: 'People', kind: 'number' },
    {
      name: 'total',
      label: 'Total',
      kind: 'money',
      optional: true,
      asks: 'never',
    },
    {
      name: 'deposit',
      label: 'Deposit',
      kind: 'money',
      optional: true,
      asks: 'never',
    },
    { name: 'place', label: 'Meeting point', kind: 'text' },
    { name: 'note', label: 'Note', kind: 'long-text', optional: true },
    { name: 'bookedAt', label: 'Booked', kind: 'date', system: true },
  ],
});

import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { BookingsStore } from '@marketplace/product/bookings/data-access';
import { BOOKING_VIEWS } from '@marketplace/entities/booking/ui';

/** Booking a time or a place. */
export const routes = pagesOf(
  { domain: 'product/bookings', store: BookingsStore, views: BOOKING_VIEWS },
  [
    {
      page: 'create',
      name: 'book',
      title: 'Book',
      intro: 'Choose when, and for how many.',
      submit: 'Book it',
      done: 'Your booking is in. We tell you once it is confirmed.',
      about: 'listing',
    },
    {
      page: 'list',
      name: 'my-bookings',
      title: 'My bookings',
      intro: 'What you booked, the nearest first.',
      signedIn: true,
    },
    {
      page: 'detail',
      name: 'booking',
      title: 'Booking',
      signedIn: true,
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
  ],
);

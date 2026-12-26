import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ViewingsStore } from '@marketplace/listing/viewings/data-access';
import { BOOKING_VIEWS } from '@marketplace/entities/booking/ui';

/** Seeing it before buying it. */
export const routes = pagesOf(
  { domain: 'listing/viewings', store: ViewingsStore, views: BOOKING_VIEWS },
  [
    {
      page: 'create',
      name: 'book-a-viewing',
      title: 'Book a viewing',
      intro: 'Pick a time that suits you both.',
      submit: 'Ask for this time',
      done: 'The seller has your request. We tell you once it is confirmed.',
      signedIn: true,
      about: 'listing',
    },
    {
      page: 'detail',
      name: 'viewing',
      title: 'Viewing',
      signedIn: true,
      related: { views: LISTING_VIEWS, all: 'listings' },
    },
  ],
);

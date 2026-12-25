import { pagesOf } from '@marketplace/core/kinds/feature';
import { ReservationsStore } from '@marketplace/purchase/reservations/data-access';
import { BOOKING_VIEWS } from '@marketplace/entities/booking/ui';

/** Holding something for a while. */
export const routes = pagesOf(
  {
    domain: 'purchase/reservations',
    access: 'signed-in',
    store: ReservationsStore,
    views: BOOKING_VIEWS,
    oneByOne: true,
  },
  [
    {
      page: 'create',
      name: 'reserve',
      title: 'Reserve',
      intro: 'The seller holds it for you, and nobody else can buy it.',
      submit: 'Reserve it',
      done: 'It is held for you. We told the seller.',
      about: 'listing',
    },
    {
      page: 'list',
      name: 'my-reservations',
      title: 'My reservations',
      intro: 'What is held for you, and until when.',
      always: { kind: 'reservation' },
    },
  ],
);

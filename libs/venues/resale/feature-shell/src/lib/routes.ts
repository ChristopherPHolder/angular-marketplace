import { pagesOf } from '@marketplace/core/kinds/feature';
import { ResaleStore } from '@marketplace/venues/resale/data-access';
import { TICKET_VIEWS } from '@marketplace/entities/ticket/ui';

/** Tickets from one visitor to the next, at a fair price. */
export const routes = pagesOf(
  {
    domain: 'venues/resale',
    access: 'signed-in',
    store: ResaleStore,
    views: TICKET_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'tickets-for-resale',
      title: 'Tickets for resale',
      intro:
        'From people who can’t come. Never more than the limit of the event.',
    },
    {
      page: 'ask',
      name: 'offer-my-ticket',
      title: 'Offer my ticket',
      intro: 'Say what you want for it. The limit keeps it fair.',
      submit: 'Offer it',
      done: 'It is on offer. We tell you when somebody buys it.',
    },
  ],
);

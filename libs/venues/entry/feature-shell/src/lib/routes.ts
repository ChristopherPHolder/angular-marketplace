import { pagesOf } from '@marketplace/core/kinds/feature';
import { EntryStore } from '@marketplace/venues/entry/data-access';
import { TICKET_VIEWS } from '@marketplace/entities/ticket/ui';

/** Letting people in, each ticket once. */
export const routes = pagesOf(
  {
    domain: 'venues/entry',
    access: 'permission',
    store: EntryStore,
    views: TICKET_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'ticket-check',
      title: 'Ticket check',
      intro: 'Scan or type a code. It works without a connection too.',
    },
    {
      page: 'overview',
      name: 'entry-gates',
      title: 'Entry gates',
      intro: 'How quickly people get in, and where they wait.',
    },
  ],
);

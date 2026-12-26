import { pagesOf } from '@marketplace/core/kinds/feature';
import { EventsStore } from '@marketplace/discovery/events/data-access';
import { GUIDE_VIEWS } from '@marketplace/entities/guide/ui';

/** What happens where people meet. */
export const routes = pagesOf(
  {
    domain: 'discovery/events',
    store: EventsStore,
    views: GUIDE_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'overview',
      name: 'event-calendar',
      title: 'Event calendar',
      intro: 'Fairs, open days and workshops in the coming weeks.',
      always: { kind: 'event' },
      notes: [
        {
          heading: 'Add your own',
          text: 'Anyone who sells here can announce an event. We look at each before it appears.',
        },
      ],
    },
    {
      page: 'detail',
      name: 'event',
      title: 'Event',
    },
  ],
);

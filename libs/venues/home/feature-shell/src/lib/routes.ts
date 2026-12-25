import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/venues/home/data-access';
import { VENUE_EVENT_VIEWS } from '@marketplace/entities/venue-event/ui';

/** What happens today, and what still needs somebody. */
export const routes = pagesOf(
  {
    domain: 'venues/home',
    access: 'permission',
    store: HomeStore,
    views: VENUE_EVENT_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'events-today',
      title: 'Events today',
      intro: 'What happens today, hour by hour, and what still needs somebody.',
    },
  ],
);

import { pagesOf } from '@marketplace/core/kinds/feature';

/** Events from the first idea to the last guest. */
export const routes = pagesOf(
  { domain: 'venues/events', access: 'permission' },
  [
    {
      page: 'own',
      name: 'events',
      title: 'Events',
      load: async () =>
        (await import('@marketplace/venues/events/feature-events')).EventsPage,
    },
    {
      page: 'own',
      name: 'event-page',
      title: 'Event page',
      needsId: true,
      load: async () =>
        (await import('@marketplace/venues/events/feature-event-page'))
          .EventPagePage,
    },
    {
      page: 'own',
      name: 'plan-an-event',
      title: 'Plan an event',
      load: async () =>
        (await import('@marketplace/venues/events/feature-plan-an-event'))
          .PlanAnEventPage,
    },
  ],
);

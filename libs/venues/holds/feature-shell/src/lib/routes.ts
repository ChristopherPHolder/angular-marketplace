import { pagesOf } from '@marketplace/core/kinds/feature';

/** Places nobody can buy yet. */
export const routes = pagesOf(
  { domain: 'venues/holds', access: 'permission' },
  [
    {
      page: 'own',
      name: 'held-places',
      title: 'Held places',
      load: async () =>
        (await import('@marketplace/venues/holds/feature-held-places'))
          .HeldPlacesPage,
    },
    {
      page: 'own',
      name: 'hold-places',
      title: 'Hold places',
      needsId: true,
      load: async () =>
        (await import('@marketplace/venues/holds/feature-hold-places'))
          .HoldPlacesPage,
    },
  ],
);

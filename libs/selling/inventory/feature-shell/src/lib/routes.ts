import { pagesOf } from '@marketplace/core/kinds/feature';

/** What a seller has. */
export const routes = pagesOf(
  { domain: 'selling/inventory', access: 'permission' },
  [
    {
      page: 'own',
      name: 'my-listings',
      title: 'My listings',
      load: async () =>
        (await import('@marketplace/selling/inventory/feature-my-listings'))
          .MyListingsPage,
    },
    {
      page: 'own',
      name: 'bulk-edit',
      title: 'Bulk edit',
      load: async () =>
        (await import('@marketplace/selling/inventory/feature-bulk-edit'))
          .BulkEditPage,
    },
    {
      page: 'own',
      name: 'archived-listings',
      title: 'Archived listings',
      load: async () =>
        (
          await import(
            '@marketplace/selling/inventory/feature-archived-listings'
          )
        ).ArchivedListingsPage,
    },
  ],
);

import { pagesOf } from '@marketplace/core/kinds/feature';

/** Writing listings. */
export const routes = pagesOf(
  { domain: 'selling/editor', access: 'permission' },
  [
    {
      page: 'own',
      name: 'create-a-listing',
      title: 'Create a listing',
      load: async () =>
        (await import('@marketplace/selling/editor/feature-create-a-listing'))
          .CreateAListingPage,
    },
    {
      page: 'own',
      name: 'edit-a-listing',
      title: 'Edit a listing',
      needsId: true,
      load: async () =>
        (await import('@marketplace/selling/editor/feature-edit-a-listing'))
          .EditAListingPage,
    },
    {
      page: 'own',
      name: 'drafts',
      title: 'Drafts',
      load: async () =>
        (await import('@marketplace/selling/editor/feature-drafts')).DraftsPage,
    },
    {
      page: 'own',
      name: 'import-listings',
      title: 'Import listings',
      load: async () =>
        (await import('@marketplace/selling/editor/feature-import-listings'))
          .ImportListingsPage,
    },
  ],
);

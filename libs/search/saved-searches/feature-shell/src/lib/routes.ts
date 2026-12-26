import { pagesOf } from '@marketplace/core/kinds/feature';

/** Searches that go on by themselves. */
export const routes = pagesOf(
  { domain: 'search/saved-searches', access: 'signed-in' },
  [
    {
      page: 'own',
      name: 'saved-searches',
      title: 'Saved searches',
      load: async () =>
        (
          await import(
            '@marketplace/search/saved-searches/feature-saved-searches'
          )
        ).SavedSearchesPage,
    },
  ],
);

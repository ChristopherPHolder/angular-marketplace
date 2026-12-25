import { pagesOf } from '@marketplace/core/kinds/feature';

/** What somebody wants to find again. */
export const routes = pagesOf(
  { domain: 'discovery/saved', access: 'signed-in' },
  [
    {
      page: 'own',
      name: 'favourites',
      title: 'Favourites',
      load: async () =>
        (await import('@marketplace/discovery/saved/feature-favourites'))
          .FavouritesPage,
    },
    {
      page: 'own',
      name: 'saved-sellers',
      title: 'Saved sellers',
      load: async () =>
        (await import('@marketplace/discovery/saved/feature-saved-sellers'))
          .SavedSellersPage,
    },
  ],
);

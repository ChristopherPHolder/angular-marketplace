import { pagesOf } from '@marketplace/core/kinds/feature';

/** Searching by place. */
export const routes = pagesOf({ domain: 'search/map-search' }, [
  {
    page: 'own',
    name: 'search-on-a-map',
    title: 'Search on a map',
    load: async () =>
      (await import('@marketplace/search/map-search/feature-search-on-a-map'))
        .SearchOnAMapPage,
  },
]);

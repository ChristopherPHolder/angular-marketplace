import { pagesOf } from '@marketplace/core/kinds/feature';

/** Where it is. */
export const routes = pagesOf({ domain: 'listing/location' }, [
  {
    page: 'own',
    name: 'listing-map',
    title: 'Listing map',
    load: async () =>
      (await import('@marketplace/listing/location/feature-listing-map'))
        .ListingMapPage,
  },
]);

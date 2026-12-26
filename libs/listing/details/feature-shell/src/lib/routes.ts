import { pagesOf } from '@marketplace/core/kinds/feature';

/** One listing, with everything that helps to decide. */
export const routes = pagesOf({ domain: 'listing/details', isAlwaysOn: true }, [
  {
    page: 'own',
    name: 'listing-details',
    title: 'Listing details',
    needsId: true,
    load: async () =>
      (await import('@marketplace/listing/details/feature-listing-details'))
        .ListingDetailsPage,
  },
  {
    page: 'own',
    name: 'listing-preview',
    title: 'Listing preview',
    needsId: true,
    load: async () =>
      (await import('@marketplace/listing/details/feature-listing-preview'))
        .ListingPreviewPage,
  },
]);

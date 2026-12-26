import { pagesOf } from '@marketplace/core/kinds/feature';

/** What buyers say afterwards. */
export const routes = pagesOf({ domain: 'listing/reviews' }, [
  {
    page: 'own',
    name: 'all-reviews',
    title: 'All reviews',
    load: async () =>
      (await import('@marketplace/listing/reviews/feature-all-reviews'))
        .AllReviewsPage,
  },
  {
    page: 'own',
    name: 'write-a-review',
    title: 'Write a review',
    signedIn: true,
    load: async () =>
      (await import('@marketplace/listing/reviews/feature-write-a-review'))
        .WriteAReviewPage,
  },
]);

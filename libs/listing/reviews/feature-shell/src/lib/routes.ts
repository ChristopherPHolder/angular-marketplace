import { pagesOf } from '@marketplace/core/kinds/feature';
import { ReviewsStore } from '@marketplace/listing/reviews/data-access';
import { REVIEW_VIEWS } from '@marketplace/entities/review/ui';

/** What buyers say afterwards. */
export const routes = pagesOf(
  {
    domain: 'listing/reviews',
    store: ReviewsStore,
    views: REVIEW_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'list',
      name: 'all-reviews',
      title: 'All reviews',
      intro: 'From people who really bought it.',
      always: { status: 'published' },
    },
    {
      page: 'create',
      name: 'write-a-review',
      title: 'Write a review',
      intro: 'Tell others what you would have liked to know.',
      submit: 'Post the review',
      done: 'Thank you. It appears as soon as we have read it.',
      signedIn: true,
      about: 'listing',
    },
  ],
);

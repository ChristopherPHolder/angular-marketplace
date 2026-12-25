import { pagesOf } from '@marketplace/core/kinds/feature';
import { PlansStore } from '@marketplace/product/plans/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** Choosing between plans. */
export const routes = pagesOf(
  {
    domain: 'product/plans',
    store: PlansStore,
    views: LISTING_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'overview',
      name: 'compare-plans',
      title: 'Compare plans',
      intro: 'What each plan holds, side by side.',
      notes: [
        {
          heading: 'How to choose',
          text: 'Count how often you will really use it. The smallest plan is enough for most people.',
        },
        {
          heading: 'Changing later',
          text: 'You can go up at any time, and down at the end of a month.',
        },
      ],
    },
  ],
);

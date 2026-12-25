import { pagesOf } from '@marketplace/core/kinds/feature';
import { ProgressStore } from '@marketplace/product/progress/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** How something that takes time is coming along. */
export const routes = pagesOf(
  {
    domain: 'product/progress',
    store: ProgressStore,
    views: LISTING_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'overview',
      name: 'follow-it',
      title: 'Follow it',
      intro: 'Where your order is being made, stage by stage.',
      notes: [
        {
          heading: 'What the stages mean',
          text: 'Ordered, in the making, checked, and on the way. We tell you when it moves on.',
        },
      ],
    },
  ],
);

import { pagesOf } from '@marketplace/core/kinds/feature';
import { GuidanceStore } from '@marketplace/product/guidance/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** Help with doing it right. */
export const routes = pagesOf(
  {
    domain: 'product/guidance',
    store: GuidanceStore,
    views: LISTING_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'overview',
      name: 'step-by-step-guide',
      title: 'Step-by-step guide',
      intro: 'From unpacking to the first use, one step at a time.',
      notes: [
        {
          heading: 'Before you start',
          text: 'Lay everything out and count the parts. You need about an hour and a second pair of hands.',
        },
        {
          heading: 'If you get stuck',
          text: 'Ask the seller. Say which step you are on, and add a picture.',
        },
      ],
    },
  ],
);

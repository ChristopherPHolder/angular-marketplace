import { pagesOf } from '@marketplace/core/kinds/feature';
import { PricingStore } from '@marketplace/listing/pricing/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** Whether a price is a good one. */
export const routes = pagesOf(
  {
    domain: 'listing/pricing',
    store: PricingStore,
    views: LISTING_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'overview',
      name: 'price-guide',
      title: 'Price guide',
      intro: 'What things like this cost right now.',
      notes: [
        {
          heading: 'How we compare',
          text: 'We look at what was really paid in the last ninety days, not at what was asked.',
        },
        {
          heading: 'What moves a price',
          text: 'Age and condition first, then the season. Two owners more cost about five percent.',
        },
      ],
    },
  ],
);

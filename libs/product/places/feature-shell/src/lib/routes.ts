import { pagesOf } from '@marketplace/core/kinds/feature';
import { PlacesStore } from '@marketplace/product/places/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** What is around a place. */
export const routes = pagesOf(
  {
    domain: 'product/places',
    store: PlacesStore,
    views: LISTING_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'overview',
      name: 'place-explorer',
      title: 'Place explorer',
      intro: 'Shops, stops and parks around what you are looking at.',
      notes: [
        {
          heading: 'Distances',
          text: 'We count the way on foot, not the straight line.',
        },
      ],
    },
  ],
);

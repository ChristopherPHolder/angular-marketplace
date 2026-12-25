import { pagesOf } from '@marketplace/core/kinds/feature';
import { PreviewsStore } from '@marketplace/product/previews/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** Seeing something before it is there. */
export const routes = pagesOf(
  {
    domain: 'product/previews',
    store: PreviewsStore,
    views: LISTING_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'overview',
      name: 'try-it-in-your-room',
      title: 'Try it in your room',
      intro: 'See the size and colour at your own place, with your camera.',
      notes: [
        {
          heading: 'For a good picture',
          text: 'Stand two or three steps away, in daylight. Point at the floor first, so the size is right.',
        },
        {
          heading: 'Your pictures stay with you',
          text: 'The camera picture never leaves your device.',
        },
      ],
    },
  ],
);

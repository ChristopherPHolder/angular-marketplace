import { pagesOf } from '@marketplace/core/kinds/feature';
import { SamplesStore } from '@marketplace/product/samples/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** Looking and listening before buying. */
export const routes = pagesOf(
  {
    domain: 'product/samples',
    store: SamplesStore,
    views: LISTING_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'overview',
      name: 'sample-viewer',
      title: 'Sample viewer',
      intro: 'A few pages, a short clip or a close look, before you decide.',
      notes: [
        {
          heading: 'What a sample shows',
          text: 'It is taken from the thing that is on sale, not from an advertisement.',
        },
      ],
    },
  ],
);

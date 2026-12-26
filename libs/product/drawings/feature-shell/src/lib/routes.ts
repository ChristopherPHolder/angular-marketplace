import { pagesOf } from '@marketplace/core/kinds/feature';
import { DrawingsStore } from '@marketplace/product/drawings/data-access';
import { LISTING_VIEWS } from '@marketplace/entities/listing/ui';

/** Measurements and plans of a thing. */
export const routes = pagesOf(
  {
    domain: 'product/drawings',
    store: DrawingsStore,
    views: LISTING_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'overview',
      name: 'drawing-viewer',
      title: 'Drawing viewer',
      intro: 'Drawings with measurements, to check before you buy.',
      notes: [
        {
          heading: 'Reading a drawing',
          text: 'All lengths are in millimetres. A dashed line is something you can’t see from this side.',
        },
      ],
    },
  ],
);

import { pagesOf } from '@marketplace/core/kinds/feature';
import { TodayStore } from '@marketplace/saleroom/today/data-access';
import { LOT_VIEWS } from '@marketplace/entities/lot/ui';

/** The saleroom today. */
export const routes = pagesOf(
  {
    domain: 'saleroom/today',
    access: 'permission',
    store: TodayStore,
    views: LOT_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'saleroom-today',
      title: 'Saleroom today',
      intro: 'The next sale, and what is not ready for it yet.',
      notes: [
        {
          heading: 'The evening before',
          text: 'Check that every lot has a picture and every bidder is approved.',
        },
      ],
    },
  ],
);

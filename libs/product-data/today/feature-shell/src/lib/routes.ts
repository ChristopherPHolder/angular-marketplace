import { pagesOf } from '@marketplace/core/kinds/feature';
import { TodayStore } from '@marketplace/product-data/today/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** What product data needs today. */
export const routes = pagesOf(
  {
    domain: 'product-data/today',
    access: 'permission',
    store: TodayStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'product-data-today',
      title: 'Product data today',
      intro: 'Items to approve, to translate and to finish.',
    },
  ],
);

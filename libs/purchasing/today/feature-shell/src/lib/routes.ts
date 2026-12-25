import { pagesOf } from '@marketplace/core/kinds/feature';
import { TodayStore } from '@marketplace/purchasing/today/data-access';
import { PURCHASE_ORDER_VIEWS } from '@marketplace/entities/purchase-order/ui';

/** What buyers have to do today. */
export const routes = pagesOf(
  {
    domain: 'purchasing/today',
    access: 'permission',
    store: TodayStore,
    views: PURCHASE_ORDER_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'purchasing-today',
      title: 'Purchasing today',
      intro: 'Orders to approve, deliveries that are late and bills that wait.',
    },
  ],
);

import { pagesOf } from '@marketplace/core/kinds/feature';
import { TodayStore } from '@marketplace/stores/today/data-access';
import { ORDER_VIEWS } from '@marketplace/entities/order/ui';

/** The day in one store. */
export const routes = pagesOf(
  {
    domain: 'stores/today',
    access: 'permission',
    store: TodayStore,
    views: ORDER_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'store-today',
      title: 'Store today',
      intro: 'Sales so far, orders to hand over, and who has an appointment.',
    },
  ],
);

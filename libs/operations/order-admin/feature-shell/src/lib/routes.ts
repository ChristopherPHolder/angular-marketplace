import { pagesOf } from '@marketplace/core/kinds/feature';
import { OrderAdminStore } from '@marketplace/operations/order-admin/data-access';
import { ORDER_VIEWS } from '@marketplace/entities/order/ui';

/** Looking into orders. */
export const routes = pagesOf(
  {
    domain: 'operations/order-admin',
    access: 'permission',
    isAlwaysOn: true,
    store: OrderAdminStore,
    views: ORDER_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'order-lookup',
      title: 'Order lookup',
      intro: 'Find any order by its number, buyer or seller.',
    },
    {
      page: 'detail',
      name: 'order-record',
      title: 'Order record',
    },
  ],
);

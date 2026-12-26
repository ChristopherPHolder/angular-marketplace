import { KindViews } from '@marketplace/core/kinds/util';
import { Order, ORDER_KIND } from '@marketplace/entities/order/model';
import { OrderHighlight } from './order-highlight/order-highlight';
import { OrderInside } from './order-inside/order-inside';

/** What only orders have, for the views and pages that all kinds share. */
export const ORDER_VIEWS: KindViews<Order> = {
  kind: ORDER_KIND,
  highlight: OrderHighlight,
  inside: OrderInside,
};

import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import {
  ORDER_DELIVERY_MODE_OPTIONS,
  ORDER_STATUSES,
  Order,
  orderTitle,
} from '@marketplace/entities/order/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load orders, and what is worth knowing about each. */
export const orderData = recordData<Order>({
  loader: OrderLoader,
  repository: OrderRepository,
  label: 'Order',
  failed: 'We couldn’t load the orders',
  titleOf: orderTitle,
  sort: '-placedAt',
  statuses: ORDER_STATUSES,
  choices: {
    status: ORDER_STATUSES,
    deliveryMode: ORDER_DELIVERY_MODE_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'subtotal', label: 'Items', kind: 'money' },
    { name: 'deliveryMode', label: 'Handover', kind: 'choice' },
  ],
});

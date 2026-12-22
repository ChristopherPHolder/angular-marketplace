import { Component, computed, input } from '@angular/core';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  ORDER_STATUSES,
  Order,
  OrderDeliveryMode,
  OrderStatus,
} from '@marketplace/entities/order/model';

/** What is picked up or downloaded never travels. */
const WAYS: Readonly<Record<OrderDeliveryMode, readonly OrderStatus[]>> = {
  parcel: ['placed', 'paid', 'preparing', 'shipped', 'delivered'],
  freight: ['placed', 'paid', 'preparing', 'shipped', 'delivered'],
  pickup: ['placed', 'paid', 'preparing', 'ready', 'delivered'],
  digital: ['placed', 'paid', 'delivered'],
};

/** How far an order is, on the way that fits how it gets to somebody. */
@Component({
  selector: 'orders-history-progress',
  imports: [StatusWay],
  template: `<core-status-way
    [status]="order().status"
    [statuses]="statuses"
    [way]="way()"
  />`,
})
export class HistoryProgress {
  readonly order = input.required<Pick<Order, 'status' | 'deliveryMode'>>();

  protected readonly statuses = ORDER_STATUSES;
  protected readonly way = computed(() => WAYS[this.order().deliveryMode]);
}

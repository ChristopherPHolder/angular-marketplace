import { Component, input } from '@angular/core';
import { StatusWay } from '@marketplace/core/processes/ui';
import { ORDER_STATUSES, OrderStatus } from '@marketplace/entities/order/model';

const WAY: readonly OrderStatus[] = [
  'placed',
  'paid',
  'preparing',
  'shipped',
  'delivered',
];

/** How far one is on its usual way from “Ordered” to “Delivered”. */
@Component({
  selector: 'purchase-subscriptions-progress',
  imports: [StatusWay],
  template: `<core-status-way
    [status]="status()"
    [statuses]="statuses"
    [way]="way"
  />`,
})
export class SubscriptionsProgress {
  readonly status = input.required<OrderStatus>();

  protected readonly statuses = ORDER_STATUSES;
  protected readonly way = WAY;
}

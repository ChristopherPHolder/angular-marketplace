import { Component, input } from '@angular/core';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  PAYMENT_STATUSES,
  PaymentStatus,
} from '@marketplace/entities/payment/model';

const WAY: readonly PaymentStatus[] = ['pending', 'authorized', 'paid'];

/** How far one is on its usual way from “In progress” to “Paid”. */
@Component({
  selector: 'purchase-gift-cards-progress',
  imports: [StatusWay],
  template: `<core-status-way
    [status]="status()"
    [statuses]="statuses"
    [way]="way"
  />`,
})
export class GiftCardsProgress {
  readonly status = input.required<PaymentStatus>();

  protected readonly statuses = PAYMENT_STATUSES;
  protected readonly way = WAY;
}

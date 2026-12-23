import { Component, input } from '@angular/core';
import { StatusWay } from '@marketplace/core/processes/ui';
import {
  PAYMENT_STATUSES,
  Payment,
  PaymentStatus,
} from '@marketplace/entities/payment/model';

const WAY: readonly PaymentStatus[] = ['pending', 'authorized', 'paid'];

/** What there is to know about this payment. */
@Component({
  selector: 'sustainability-offset-purchase-page-story',
  imports: [StatusWay],
  template: `<core-status-way
    [status]="payment().status"
    [statuses]="statuses"
    [way]="way"
  /> `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
  `,
})
export class OffsetPurchasePageStory {
  readonly payment = input.required<Payment>();

  protected readonly statuses = PAYMENT_STATUSES;
  protected readonly way = WAY;
}

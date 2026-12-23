import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';
import { Payment } from '@marketplace/entities/payment/model';
import { refundWayOf } from '@marketplace/orders/refunds/util';

/** The way of the money, from the payment to where it comes out again. */
@Component({
  selector: 'orders-refund-steps',
  imports: [DatePipe, TextPipe, Timeline, TimelineItem],
  template: `<ds-timeline [label]="'The way of your money' | text">
    <ds-timeline-item
      [heading]="'You paid' | text"
      [time]="payment().createdAt | date"
      [dateTime]="payment().createdAt"
      [stateLabel]="'Done' | text"
      >{{ payment().methodText }}</ds-timeline-item
    >
    <ds-timeline-item
      [heading]="'We sent it back' | text"
      [stateLabel]="'Done' | text"
      >{{
        'The seller doesn’t have to do anything for this.' | text
      }}</ds-timeline-item
    >
    <ds-timeline-item
      state="current"
      [heading]="way().arrives | text"
      [time]="way().takes | text"
      [stateLabel]="'Now' | text"
      >{{
        'Not there after that? Ask your bank for {number}.'
          | text: { number: payment().reference }
      }}</ds-timeline-item
    >
  </ds-timeline>`,
})
export class RefundSteps {
  readonly payment = input.required<Payment>();

  protected readonly way = computed(() => refundWayOf(this.payment().method));
}

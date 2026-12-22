import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';
import { Claim } from '@marketplace/entities/claim/model';
import { Order } from '@marketplace/entities/order/model';
import { whoPaysTheWayBack } from '@marketplace/orders/returns/util';
import { Day } from '@marketplace/toolkit/dates';

/** What to do with the label, and what happens after that. */
@Component({
  selector: 'orders-return-steps',
  imports: [DatePipe, MoneyPipe, TextPipe, Timeline, TimelineItem],
  template: `<ds-timeline [label]="'How it goes on' | text">
    <ds-timeline-item
      [heading]="'Pack it the way it came' | text"
      [state]="isDecided() ? 'done' : 'current'"
    >
      {{ 'The slip goes into the parcel, the label on the outside.' | text }}
    </ds-timeline-item>
    <ds-timeline-item
      [heading]="
        'Hand it in by {day}' | text: { day: sendBefore() | date: 'long' }
      "
      [state]="isDecided() ? 'done' : 'upcoming'"
    >
      {{
        paysTheWay() === 'buyer'
          ? ('You pay for the way at the counter.' | text)
          : ('It costs you nothing.' | text)
      }}
    </ds-timeline-item>
    <ds-timeline-item
      [heading]="
        '{seller} has a look at it' | text: { seller: order().sellerName }
      "
      [state]="isDecided() ? 'done' : 'upcoming'"
    >
      {{ 'They have three days from when it arrives.' | text }}
    </ds-timeline-item>
    <ds-timeline-item
      [heading]="
        claim().wish === 'replacement'
          ? ('Another one is on its way to you' | text)
          : ('You get {amount} back' | text: { amount: claim().amount | money })
      "
      [state]="isDecided() ? 'done' : 'upcoming'"
    >
      {{ claim().decision ?? '' }}
    </ds-timeline-item>
  </ds-timeline>`,
})
export class ReturnSteps {
  readonly claim = input.required<Claim>();
  readonly order = input.required<Order>();
  readonly sendBefore = input.required<Day>();

  protected readonly isDecided = computed(
    () => this.claim().status === 'decided',
  );
  protected readonly paysTheWay = computed(() =>
    whoPaysTheWayBack(this.claim().reason),
  );
}

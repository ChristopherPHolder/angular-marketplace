import { Component, computed, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Meter } from '@marketplace/design-system/meter';
import { Payment } from '@marketplace/entities/payment/model';
import { moneyBack, moneyKept } from '@marketplace/orders/refunds/util';

/** What somebody paid, split into what came back and what the seller kept. */
@Component({
  selector: 'orders-refund-share',
  imports: [Meter, MoneyPipe, TextPipe],
  template: `<ds-meter
      [hideText]="true"
      [label]="'Came back' | text"
      [max]="payment().amount.amount"
      [value]="back().amount"
      [valueText]="back() | money"
    />
    <dl>
      <div>
        <dt>{{ 'You paid' | text }}</dt>
        <dd>{{ payment().amount | money }}</dd>
      </div>
      <div class="back">
        <dt>{{ 'Came back' | text }}</dt>
        <dd>{{ back() | money }}</dd>
      </div>
      @if (kept().amount) {
        <div>
          <dt>{{ 'The seller keeps' | text }}</dt>
          <dd>{{ kept() | money }}</dd>
        </div>
      }
    </dl>`,
  styles: `
    dl {
      display: grid;
      gap: calc(var(--space) * 2);
      margin: calc(var(--space) * 4) 0 0;
    }
    div {
      display: flex;
      justify-content: space-between;
    }
    dd {
      margin: 0;
      font-variant-numeric: tabular-nums;
    }
    .back {
      font-weight: 700;
    }
  `,
})
export class RefundShare {
  readonly payment = input.required<Payment>();

  protected readonly back = computed(() => moneyBack(this.payment()));
  protected readonly kept = computed(() => moneyKept(this.payment()));
}

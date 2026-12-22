import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { ClaimReason } from '@marketplace/entities/claim/model';
import { Order } from '@marketplace/entities/order/model';
import {
  ReturnedQuantities,
  moneyBackFor,
  returnWindowOf,
  whoPaysTheWayBack,
} from '@marketplace/orders/returns/util';

/** What comes back for what goes back, while somebody still decides. */
@Component({
  selector: 'orders-return-money-view',
  imports: [DatePipe, MoneyPipe, TextPipe],
  template: `<h2>{{ 'What you get back' | text }}</h2>
    <dl aria-live="polite">
      <div>
        <dt>{{ 'Items' | text }}</dt>
        <dd>{{ back().items | money }}</dd>
      </div>
      @if (back().delivery.amount) {
        <div>
          <dt>{{ 'Delivery' | text }}</dt>
          <dd>{{ back().delivery | money }}</dd>
        </div>
      }
      <div class="total">
        <dt>{{ 'Total' | text }}</dt>
        <dd>{{ back().total | money }}</dd>
      </div>
    </dl>
    @if (reason(); as why) {
      <p>
        {{
          paysTheWay() === 'buyer'
            ? ('You pay for the parcel back.' | text)
            : ('{seller} pays for the parcel back.'
              | text: { seller: order().sellerName })
        }}
      </p>
    }
    <p>
      {{
        'Your money comes back the way you paid, once the seller has it.' | text
      }}
    </p>
    @if (lastDay(); as day) {
      <p>{{ 'Send it by {day}.' | text: { day: day | date: 'long' } }}</p>
    }`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font: 600 1.125rem / 1.3 var(--font-heading);
    }
    dl {
      display: grid;
      gap: calc(var(--space) * 2);
      margin: 0;
    }
    div {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 4);
    }
    dd {
      margin: 0;
      font-variant-numeric: tabular-nums;
    }
    .total {
      padding-block-start: calc(var(--space) * 2);
      border-block-start: 1px solid var(--color-border);
      font-weight: 700;
    }
    p {
      margin: calc(var(--space) * 3) 0 0;
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
  `,
})
export class ReturnMoneyView {
  readonly order = input.required<Order>();
  readonly quantities = input.required<ReturnedQuantities>();
  readonly reason = input<ClaimReason>();

  protected readonly back = computed(() =>
    moneyBackFor(this.order(), this.quantities()),
  );
  protected readonly paysTheWay = computed(() => {
    const reason = this.reason();
    return reason && whoPaysTheWayBack(reason);
  });
  protected readonly lastDay = computed(() => {
    const window = returnWindowOf(this.order());
    return window.state === 'open' ? window.lastDay : undefined;
  });
}

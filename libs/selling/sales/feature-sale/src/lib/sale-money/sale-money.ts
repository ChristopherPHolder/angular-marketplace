import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge, BadgeTone } from '@marketplace/design-system/badge';
import {
  SaleMoney as SaleSums,
  saleMoneyOf,
} from '@marketplace/selling/sales/util';
import { Order } from '@marketplace/entities/order/model';

const STATES: Readonly<
  Record<
    SaleSums['state'],
    { readonly label: string; readonly tone: BadgeTone; readonly why: string }
  >
> = {
  waiting: {
    label: 'Not paid yet',
    tone: 'warning',
    why: 'Don’t send anything before the money is here.',
  },
  held: {
    label: 'Held by us',
    tone: 'primary',
    why: 'Your buyer has 3 days to look at it once it arrived. Then it is yours.',
  },
  released: {
    label: 'Yours',
    tone: 'success',
    why: 'It comes with your next payout.',
  },
  back: {
    label: 'Went back',
    tone: 'neutral',
    why: 'Your buyer gets everything back that was paid.',
  },
};

/** What this sale brings, and where the money is right now. */
@Component({
  selector: 'selling-sale-money',
  imports: [Badge, DatePipe, MoneyPipe, TextPipe],
  template: `<h2>{{ 'Money' | text }}</h2>
    <ds-badge [tone]="state().tone">{{ state().label | text }}</ds-badge>
    <p>
      @if (sums().state === 'held' && sums().freeOn; as day) {
        {{ 'It is yours from {day} on.' | text: { day: (day | date) } }}
      } @else {
        {{ state().why | text }}
      }
    </p>
    <dl>
      <div>
        <dt>{{ 'Items' | text }}</dt>
        <dd>{{ sums().goods | money }}</dd>
      </div>
      <div>
        <dt>{{ 'Delivery' | text }}</dt>
        <dd>{{ sums().delivery | money }}</dd>
      </div>
      <div class="total">
        <dt>{{ 'Your buyer paid' | text }}</dt>
        <dd>{{ sums().total | money }}</dd>
      </div>
      <div class="small">
        <dt>{{ 'Of which tax' | text }}</dt>
        <dd>{{ sums().tax | money }}</dd>
      </div>
    </dl>`,
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 3);
    }
    h2,
    p,
    dl,
    dd {
      margin: 0;
    }
    h2 {
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
    p,
    .small {
      color: var(--color-text-muted);
    }
    dl {
      display: grid;
      justify-self: stretch;
      gap: calc(var(--space) * 2);
    }
    dl div {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 4);
    }
    dd {
      font-variant-numeric: tabular-nums;
    }
    .total {
      padding-block-start: calc(var(--space) * 2);
      border-block-start: 1px solid var(--color-border);
      font-weight: 700;
    }
    .small {
      font-size: 0.875rem;
    }
  `,
})
export class SaleMoney {
  readonly order = input.required<Order>();
  /** When it was delivered, as far as a carrier said so. */
  readonly arrivedAt = input<string>();

  private readonly now = new Date();
  protected readonly sums = computed(() =>
    saleMoneyOf(this.order(), { now: this.now, arrivedAt: this.arrivedAt() }),
  );
  protected readonly state = computed(() => STATES[this.sums().state]);
}

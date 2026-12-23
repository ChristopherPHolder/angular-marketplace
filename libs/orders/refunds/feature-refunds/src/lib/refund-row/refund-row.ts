import { Component, computed, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Payment } from '@marketplace/entities/payment/model';
import {
  moneyBack,
  moneyKept,
  refundWayOf,
} from '@marketplace/orders/refunds/util';

/** One refund in the list: how much, for what, and where it goes. */
@Component({
  selector: 'orders-refund-row',
  imports: [Card, CardLink, MarketLink, MoneyPipe, TextPipe],
  template: `<ds-card>
    <div class="row">
      <strong>{{ back() | money }}</strong>
      <div>
        <a
          dsCardLink
          [coreMarketLink]="'orders/refunds/refund/' + payment().id"
          >{{
            payment().orderName
              ? ('For order {number}'
                | text: { number: payment().orderName ?? '' })
              : ('For payment {number}' | text: { number: payment().reference })
          }}</a
        >
        <p>
          @if (kept().amount) {
            {{
              'A part of {amount}'
                | text: { amount: (payment().amount | money) }
            }}
          } @else {
            {{ 'All of it' | text }}
          }
        </p>
      </div>
      <div class="way">
        <span>{{ payment().methodText }}</span>
        <small>{{ way().takes | text }}</small>
      </div>
    </div>
  </ds-card>`,
  styles: `
    .row {
      display: grid;
      grid-template-columns: minmax(6rem, auto) 1fr;
      align-items: center;
      gap: calc(var(--space) * 2) calc(var(--space) * 5);
    }
    strong {
      font: 700 1.375rem / 1.2 var(--font-heading);
      color: var(--color-success);
    }
    p {
      margin: 0;
      color: var(--color-text-muted);
    }
    .way {
      grid-column: 2;
      display: grid;
    }
    small {
      color: var(--color-text-muted);
    }
    @media (width >= 48rem) {
      .row {
        grid-template-columns: 8rem 1fr auto;
      }
      .way {
        grid-column: auto;
        text-align: end;
      }
    }
  `,
})
export class RefundRow {
  readonly payment = input.required<Payment>();

  protected readonly back = computed(() => moneyBack(this.payment()));
  protected readonly kept = computed(() => moneyKept(this.payment()));
  protected readonly way = computed(() => refundWayOf(this.payment().method));
}

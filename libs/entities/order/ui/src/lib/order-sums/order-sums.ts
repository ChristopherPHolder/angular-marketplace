import { Component, computed, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Order } from '@marketplace/entities/order/model';
import { Money } from '@marketplace/toolkit/money';

/** What an order cost, from the things in it down to the total. */
@Component({
  selector: 'entity-order-sums',
  imports: [MoneyPipe, TextPipe],
  template: `<dl>
    <div>
      <dt>{{ 'Items' | text }}</dt>
      <dd>{{ order().subtotal | money }}</dd>
    </div>
    <div>
      <dt>{{ 'Delivery' | text }}</dt>
      <dd>
        @if (order().delivery.amount) {
          {{ order().delivery | money }}
        } @else {
          {{ 'Free' | text }}
        }
      </dd>
    </div>
    @if (discount(); as less) {
      <div class="less">
        <dt>{{ 'Discount' | text }}</dt>
        <dd>−{{ less | money }}</dd>
      </div>
    }
    <div class="total">
      <dt>{{ 'Total' | text }}</dt>
      <dd>{{ order().total | money }}</dd>
    </div>
    @if (order().tax.amount) {
      <div class="small">
        <dt>{{ 'Of which tax' | text }}</dt>
        <dd>{{ order().tax | money }}</dd>
      </div>
    }
  </dl>`,
  styles: `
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
    .less {
      color: var(--color-success);
    }
    .total {
      padding-block-start: calc(var(--space) * 2);
      border-block-start: 1px solid var(--color-border);
      font-weight: 700;
    }
    .small {
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
  `,
})
export class OrderSums {
  readonly order =
    input.required<Pick<Order, 'subtotal' | 'delivery' | 'tax' | 'total'>>();

  /** A voucher made it cheaper. Nobody writes that down, but the sums tell. */
  protected readonly discount = computed((): Money | undefined => {
    const { subtotal, delivery, total } = this.order();
    const less =
      Math.round((subtotal.amount + delivery.amount - total.amount) * 100) /
      100;
    return less > 0 ? { ...total, amount: less } : undefined;
  });
}

import { Component, computed, inject, input } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { sendsThings } from '@marketplace/core/selling/util';
import { Button } from '@marketplace/design-system/button';
import { Card } from '@marketplace/design-system/card';
import {
  BagItem,
  bagTotal,
  deliveriesOf,
} from '@marketplace/purchase/bag/util';
import { sumMoney } from '@marketplace/toolkit/money';

/** What it costs together, and the way to pay. */
@Component({
  selector: 'purchase-bag-page-figures',
  imports: [Button, Card, MarketLink, MoneyPipe, TextPipe],
  template: `<ds-card>
    <h2>{{ 'Your order' | text }}</h2>
    <dl>
      <dt>
        {{
          (count() === 1 ? 'One thing' : '{count} things')
            | text: { count: count() }
        }}
      </dt>
      <dd>{{ worth() | money }}</dd>
      @for (delivery of deliveries(); track delivery.sellerId) {
        <dt>
          {{
            (deliveries().length > 1 ? 'Delivery from {seller}' : 'Delivery')
              | text: { seller: delivery.sellerName }
          }}
        </dt>
        <dd>
          @if (delivery.price.amount) {
            {{ delivery.price | money }}
          } @else {
            {{ 'Free' | text }}
          }
        </dd>
      }
      <dt class="total">{{ 'Together' | text }}</dt>
      <dd class="total">{{ total() | money }}</dd>
    </dl>
    @if (deliveries().length) {
      <p>
        {{
          'For a parcel in the country of the seller. The next step asks where you live.'
            | text
        }}
      </p>
    }
    <a dsButton wide size="large" coreMarketLink="purchase/checkout">{{
      'Go to checkout' | text
    }}</a>
  </ds-card>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    dl {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: baseline;
      gap: calc(var(--space) * 2) calc(var(--space) * 4);
      margin: 0 0 calc(var(--space) * 4);
    }
    dd {
      margin: 0;
      font-variant-numeric: tabular-nums;
      text-align: end;
    }
    .total {
      padding-block-start: calc(var(--space) * 2);
      font-weight: 700;
      font-size: 1.25rem;
    }
    p {
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
  `,
})
export class BagPageFigures {
  readonly items = input.required<readonly BagItem[]>();

  private readonly sends = sendsThings(
    inject(MarketStore).configuration().selling?.checkout,
  );
  protected readonly worth = computed(() => bagTotal(this.items()));
  /** Until the checkout asks, nobody lives further away than the seller. */
  protected readonly deliveries = computed(() =>
    this.sends ? deliveriesOf(this.items(), { mode: 'parcel' }) : [],
  );
  protected readonly total = computed(() => {
    const worth = this.worth();
    return (
      worth &&
      sumMoney(
        [worth, ...this.deliveries().map(({ price }) => price)],
        worth.currency,
      )
    );
  });
  protected readonly count = computed(() =>
    this.items().reduce((sum, { quantity }) => sum + quantity, 0),
  );
}

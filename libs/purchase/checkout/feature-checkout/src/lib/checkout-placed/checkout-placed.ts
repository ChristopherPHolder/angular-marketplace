import { Component, computed, input } from '@angular/core';
import { FormSuccess } from '@marketplace/core/forms/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import { Order } from '@marketplace/entities/order/model';

/** It worked. Each seller has an order of their own, and the way to all of them. */
@Component({
  selector: 'purchase-checkout-placed',
  imports: [FormSuccess, Icon, Image, MarketLink, MoneyPipe, TextPipe],
  template: `<core-form-success
      heading="Thank you. Your order is in, and the seller knows."
      [canRepeat]="false"
    >
      @if (isWaiting()) {
        {{ 'It is on its way to you once your money is here.' | text }}
      }
      @if (guestKey()) {
        {{
          'We sent you an e-mail with a link to your order. Keep it: without an account, there is no other way back.'
            | text
        }}
      }
    </core-form-success>
    <ul>
      @for (order of orders(); track order.id) {
        <li>
          <a
            [coreMarketLink]="
              guestKey()
                ? 'purchase/checkout/guest-order'
                : 'orders/history/order/' + order.id
            "
            [marketLinkParams]="{ key: guestKey() }"
          >
            <ds-image ratio="1" alt="" [src]="order.lines[0]?.picture?.src" />
            <span>
              <strong>{{
                'Order {number}' | text: { number: order.number }
              }}</strong>
              <small>{{ order.sellerName }}</small>
            </span>
            <span class="sum">{{ order.total | money }}</span>
            <ds-icon name="chevron-right" [size]="20" />
          </a>
        </li>
      }
    </ul>`,
  styles: `
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      max-inline-size: 36rem;
      margin: calc(var(--space) * 8) auto;
      padding: 0;
      list-style: none;
    }
    a {
      display: grid;
      grid-template-columns: 4rem minmax(0, 1fr) auto auto;
      align-items: center;
      gap: calc(var(--space) * 4);
      padding: calc(var(--space) * 3);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
      color: inherit;
      text-decoration: none;
      transition:
        border-color 0.2s,
        translate 0.2s;
    }
    a:hover {
      border-color: var(--color-primary);
    }
    ds-image {
      overflow: hidden;
      border-radius: calc(var(--radius) * 0.7);
    }
    strong,
    small {
      display: block;
    }
    small {
      color: var(--color-text-muted);
    }
    .sum {
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class CheckoutPlaced {
  readonly orders = input.required<readonly Order[]>();
  /** For whoever bought without an account. */
  readonly guestKey = input<string>();

  /** A bank takes a few days. */
  protected readonly isWaiting = computed(() =>
    this.orders().some(({ status }) => status === 'placed'),
  );
}

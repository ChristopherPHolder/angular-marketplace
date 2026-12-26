import { Component, inject } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import { CheckoutStore } from '@marketplace/purchase/checkout/data-access';
import {
  OrderSummaryOptions,
  readOrderSummaryOptions,
} from '../order-summary-options';

/** What was ordered, where it goes, and what it comes to. */
@Component({
  selector: 'purchase-order-summary-widget',
  imports: [Icon, Image, MoneyPipe, NumberPipe, TextPipe, WidgetFrame],
  templateUrl: './order-summary-widget.html',
  styles: `
    :host {
      display: block;
    }
    .view {
      display: grid;
      gap: calc(var(--space) * 4);
      padding: calc(var(--space) * 5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      grid-template-columns: 3.5rem 1fr;
      align-items: center;
      gap: calc(var(--space) * 3);
      padding-block: calc(var(--space) * 2);
    }
    ds-image {
      overflow: hidden;
      border-radius: var(--radius);
    }
    small {
      display: block;
      color: var(--color-text-muted);
    }
    dl,
    p {
      margin: 0;
    }
    dl div {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 3);
      padding-block: var(--space);
    }
    dt {
      color: var(--color-text-muted);
    }
    dd {
      margin: 0;
      font-variant-numeric: tabular-nums;
    }
    .total {
      border-block-start: 1px solid var(--color-border);
      font-size: 1.125rem;
      font-weight: 700;
    }
  `,
})
export class OrderSummaryWidget {
  private readonly widget = injectWidget<OrderSummaryOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CheckoutStore);
  protected readonly orderId = this.widget.context['orderId'];
  protected readonly options = readOrderSummaryOptions(this.widget.options);
  protected readonly order = this.store.one(() => this.orderId);
}

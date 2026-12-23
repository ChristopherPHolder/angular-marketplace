import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { orderItemCount } from '@marketplace/entities/order/model';
import { Due } from '@marketplace/selling/parts/ui';
import { SalesStore } from '@marketplace/selling/sales/data-access';
import { byUrgency, statusesOf } from '@marketplace/selling/sales/util';
import { OpenSalesOptions, readOpenSalesOptions } from '../open-sales-options';

/** What has to leave next, the most urgent first. */
@Component({
  selector: 'selling-open-sales-widget',
  imports: [
    Due,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    TextPipe,
  ],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    @if (orders.hasValue()) {
      @if (sales().length) {
        <ul>
          @for (sale of sales(); track sale.order.id) {
            <li>
              <a
                dsLink
                [coreMarketLink]="'selling/sales/sale/' + sale.order.id"
                >{{ sale.order.lines[0].listingName || sale.order.number }}</a
              >
              @if (sale.by) {
                <selling-due [at]="sale.by" />
              }
              <small
                >{{ sale.order.buyerName }},
                {{
                  (sale.things === 1 ? '1 item' : '{count} items')
                    | text: { count: sale.things }
                }}</small
              >
            </li>
          }
        </ul>
        @if (orders.value().total > sales().length) {
          <a
            dsLink
            coreMarketLink="selling/sales"
            [marketLinkParams]="{ stage: 'to-pack' }"
            >{{ 'See all {count}' | text: { count: orders.value().total } }}</a
          >
        }
      } @else {
        <ds-empty-state [heading]="'Everything is packed' | text" [level]="3" />
      }
    } @else if (orders.error()) {
      <core-error-message
        message="We couldn’t load your sales"
        (retry)="orders.reload()"
      />
    } @else {
      <ds-loading-state like="list" [label]="'Loading' | text" />
    }`,
  styles: `
    :host {
      display: block;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    ul {
      margin: 0 0 calc(var(--space) * 3);
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      gap: var(--space) calc(var(--space) * 3);
      padding-block: calc(var(--space) * 3);
      border-block-end: 1px solid var(--color-border);
    }
    small {
      grid-column: 1 / -1;
      color: var(--color-text-muted);
    }
  `,
})
export class OpenSalesWidget {
  private readonly widget = injectWidget<OpenSalesOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readOpenSalesOptions(this.widget.options);

  protected readonly orders = inject(SalesStore).list(() => ({
    sort: 'placedAt',
    filters: { status: statusesOf('to-pack') },
    pageSize: this.options.most,
  }));
  protected readonly sales = computed(() =>
    byUrgency(this.orders.hasValue() ? this.orders.value().items : []).map(
      (one) => ({ ...one, things: orderItemCount(one.order) }),
    ),
  );
}

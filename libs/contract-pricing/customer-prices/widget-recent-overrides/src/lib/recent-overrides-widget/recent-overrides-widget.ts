import { Component, inject } from '@angular/core';
import { CustomerPricesStore } from '@marketplace/contract-pricing/customer-prices/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PriceListRow } from '@marketplace/entities/price-list/ui';
import {
  RecentOverridesOptions,
  readRecentOverridesOptions,
} from '../recent-overrides-options';

/** The newest special prices for a customer. */
@Component({
  selector: 'contract-pricing-recent-overrides-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, PriceListRow, TextPipe],
  templateUrl: './recent-overrides-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((priceLists.hasValue() && !priceLists.value().items.length))`,
  },
})
export class RecentOverridesWidget {
  private readonly widget = injectWidget<RecentOverridesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CustomerPricesStore);
  protected readonly options = readRecentOverridesOptions(this.widget.options);
  protected readonly priceLists = this.store.list(() => ({
    sort: '-validFrom',
    pageSize: this.options.count,
  }));
}

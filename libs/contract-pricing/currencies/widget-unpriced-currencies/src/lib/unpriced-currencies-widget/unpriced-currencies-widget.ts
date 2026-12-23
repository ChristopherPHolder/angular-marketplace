import { Component, inject } from '@angular/core';
import { CurrenciesStore } from '@marketplace/contract-pricing/currencies/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PriceListRow } from '@marketplace/entities/price-list/ui';
import {
  UnpricedCurrenciesOptions,
  readUnpricedCurrenciesOptions,
} from '../unpriced-currencies-options';

/** Drafts that have no currency set yet. */
@Component({
  selector: 'contract-pricing-unpriced-currencies-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PriceListRow,
    TextPipe,
  ],
  templateUrl: './unpriced-currencies-widget.html',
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
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((priceLists.hasValue() && !priceLists.value().items.length))`,
  },
})
export class UnpricedCurrenciesWidget {
  private readonly widget = injectWidget<UnpricedCurrenciesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CurrenciesStore);
  protected readonly options = readUnpricedCurrenciesOptions(
    this.widget.options,
  );
  protected readonly priceLists = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}

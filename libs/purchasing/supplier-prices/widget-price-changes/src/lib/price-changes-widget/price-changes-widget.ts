import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SupplierPriceRow } from '@marketplace/entities/supplier-price/ui';
import { SupplierPricesStore } from '@marketplace/purchasing/supplier-prices/data-access';
import {
  PriceChangesOptions,
  readPriceChangesOptions,
} from '../price-changes-options';

/** What suppliers ask, for the things that are bought. */
@Component({
  selector: 'purchasing-price-changes-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, SupplierPriceRow, TextPipe],
  templateUrl: './price-changes-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((supplierPrices.hasValue() && !supplierPrices.value().items.length))`,
  },
})
export class PriceChangesWidget {
  private readonly widget = injectWidget<PriceChangesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SupplierPricesStore);
  protected readonly options = readPriceChangesOptions(this.widget.options);
  protected readonly supplierPrices = this.store.list(() => ({
    pageSize: this.options.count,
  }));
}

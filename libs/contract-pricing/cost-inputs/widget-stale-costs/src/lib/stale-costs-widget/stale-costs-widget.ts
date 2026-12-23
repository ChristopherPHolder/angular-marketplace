import { Component, inject } from '@angular/core';
import { CostInputsStore } from '@marketplace/contract-pricing/cost-inputs/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  SupplierPriceLabel,
  SupplierPriceTitlePipe,
} from '@marketplace/entities/supplier-price/ui';
import {
  StaleCostsOptions,
  readStaleCostsOptions,
} from '../stale-costs-options';

/** Supplier prices that have not been touched for longest. */
@Component({
  selector: 'contract-pricing-stale-costs-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    SupplierPriceLabel,
    SupplierPriceTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './stale-costs-widget.html',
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
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((supplierPrices.hasValue() && !supplierPrices.value().items.length))`,
  },
})
export class StaleCostsWidget {
  private readonly widget = injectWidget<StaleCostsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CostInputsStore);
  protected readonly options = readStaleCostsOptions(this.widget.options);
  protected readonly supplierPrices = this.store.supplierPrices(() => ({
    sort: 'updatedAt',
    filters: { status: 'agreed' },
    pageSize: this.options.count,
  }));
}

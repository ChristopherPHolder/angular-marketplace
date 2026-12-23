import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  SupplierLabel,
  SupplierTitlePipe,
} from '@marketplace/entities/supplier/ui';
import { SpendAnalysisStore } from '@marketplace/sourcing/spend-analysis/data-access';
import {
  TopSuppliersOptions,
  readTopSuppliersOptions,
} from '../top-suppliers-options';

/** The most dependable suppliers we buy from. */
@Component({
  selector: 'sourcing-top-suppliers-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MoneyPipe,
    SupplierLabel,
    SupplierTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './top-suppliers-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((suppliers.hasValue() && !suppliers.value().items.length))`,
  },
})
export class TopSuppliersWidget {
  private readonly widget = injectWidget<TopSuppliersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SpendAnalysisStore);
  protected readonly options = readTopSuppliersOptions(this.widget.options);
  protected readonly suppliers = this.store.suppliers(() => ({
    sort: '-onTime',
    filters: { status: 'approved' },
    pageSize: this.options.count,
  }));
}

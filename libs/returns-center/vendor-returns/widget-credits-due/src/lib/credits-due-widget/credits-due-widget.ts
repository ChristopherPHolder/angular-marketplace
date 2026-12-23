import { Component, inject } from '@angular/core';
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
  SupplierLabel,
  SupplierTitlePipe,
} from '@marketplace/entities/supplier/ui';
import { VendorReturnsStore } from '@marketplace/returns-center/vendor-returns/data-access';
import {
  CreditsDueOptions,
  readCreditsDueOptions,
} from '../credits-due-options';

/** Suppliers who owe money for goods sent back. */
@Component({
  selector: 'returns-center-credits-due-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    SupplierLabel,
    SupplierTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './credits-due-widget.html',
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
export class CreditsDueWidget {
  private readonly widget = injectWidget<CreditsDueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(VendorReturnsStore);
  protected readonly options = readCreditsDueOptions(this.widget.options);
  protected readonly suppliers = this.store.list(() => ({
    sort: '-paymentDays',
    filters: { status: 'approved' },
    pageSize: this.options.count,
  }));
}

import { Component, inject } from '@angular/core';
import { ListingFeesStore } from '@marketplace/commissions/listing-fees/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { INVOICE_KIND_OPTIONS } from '@marketplace/entities/invoice/model';
import {
  InvoiceLabel,
  InvoiceTitlePipe,
} from '@marketplace/entities/invoice/ui';
import {
  UnpaidFeesOptions,
  readUnpaidFeesOptions,
} from '../unpaid-fees-options';

/** Fees past their date, the longest first. */
@Component({
  selector: 'commissions-unpaid-fees-widget',
  imports: [
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    InvoiceLabel,
    InvoiceTitlePipe,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './unpaid-fees-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((invoices.hasValue() && !invoices.value().items.length))`,
  },
})
export class UnpaidFeesWidget {
  private readonly widget = injectWidget<UnpaidFeesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ListingFeesStore);
  protected readonly options = readUnpaidFeesOptions(this.widget.options);
  protected readonly invoices = this.store.list(() => ({
    sort: 'dueAt',
    filters: { status: 'overdue' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = INVOICE_KIND_OPTIONS;
}

import { Component, inject } from '@angular/core';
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
import { VisitPaymentsStore } from '@marketplace/field-service/visit-payments/data-access';
import {
  UnpaidVisitsOptions,
  readUnpaidVisitsOptions,
} from '../unpaid-visits-options';

/** Invoices that are still open. */
@Component({
  selector: 'field-service-unpaid-visits-widget',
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
  templateUrl: './unpaid-visits-widget.html',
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
export class UnpaidVisitsWidget {
  private readonly widget = injectWidget<UnpaidVisitsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(VisitPaymentsStore);
  protected readonly options = readUnpaidVisitsOptions(this.widget.options);
  protected readonly invoices = this.store.list(() => ({
    sort: 'dueAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = INVOICE_KIND_OPTIONS;
}

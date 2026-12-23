import { Component, input } from '@angular/core';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  INVOICE_KIND_OPTIONS,
  Invoice,
} from '@marketplace/entities/invoice/model';
import {
  InvoiceLabel,
  InvoiceTitlePipe,
} from '@marketplace/entities/invoice/ui';
import { OverdueInvoicesOptions } from '../overdue-invoices-options';

/** Lines to compare, with the columns that say most. */
@Component({
  selector: 'finance-overdue-invoices-table',
  imports: [
    ChoicePipe,
    InvoiceLabel,
    InvoiceTitlePipe,
    Link,
    MarketLink,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './overdue-invoices-table.html',
  styles: `
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
})
export class OverdueInvoicesTable {
  readonly options = input.required<OverdueInvoicesOptions>();
  readonly invoices = input.required<readonly Invoice[]>();

  protected readonly kindOptions = INVOICE_KIND_OPTIONS;
}

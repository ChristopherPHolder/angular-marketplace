import { Component, computed, inject, input, signal } from '@angular/core';
import { KindLabel } from '@marketplace/core/kinds/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { FileSaver } from '@marketplace/core/reporting/data-access';
import { DataTable, TableCell } from '@marketplace/core/tables/ui';
import {
  NOTHING_SELECTED,
  Selection,
  TableColumn,
} from '@marketplace/core/tables/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { Invoice, INVOICE_KIND } from '@marketplace/entities/invoice/model';
import { InvoiceYear, invoiceTable } from '@marketplace/orders/invoices/util';
import { InvoicePapers } from '../invoice-papers/invoice-papers';

const COLUMNS: readonly TableColumn<Invoice>[] = [
  { key: 'number', label: 'Number', value: ({ number }) => number },
  {
    key: 'issuedAt',
    label: 'Date',
    value: ({ issuedAt }) => new Date(issuedAt),
  },
  { key: 'issuer', label: 'From', value: ({ issuer }) => issuer },
  { key: 'status', label: 'Status', value: ({ status }) => status },
  {
    key: 'total',
    label: 'Total',
    value: ({ total }) => total.amount,
    align: 'end',
  },
];

/** The invoices of one year: print them, or take them along as a table. */
@Component({
  selector: 'orders-invoices-year',
  imports: [
    Button,
    DataTable,
    Icon,
    InvoicePapers,
    KindLabel,
    Link,
    MarketLink,
    MoneyPipe,
    TableCell,
    TextPipe,
  ],
  templateUrl: './invoices-year.html',
  styleUrl: './invoices-year.scss',
})
export class InvoicesYear {
  protected readonly invoiceKind = INVOICE_KIND;
  private readonly texts = inject(Texts);
  private readonly saver = inject(FileSaver);

  readonly year = input.required<InvoiceYear>();

  protected readonly columns = COLUMNS;
  protected readonly idOf = ({ id }: Invoice) => id;
  protected readonly nameOf = ({ number }: Invoice) => number;
  protected readonly selected = signal<Selection>(NOTHING_SELECTED);
  /** The chosen ones, or all of them while nobody chose. */
  protected readonly meant = computed(() => {
    const { invoices } = this.year();
    const chosen = invoices.filter(({ id }) => this.selected().has(id));
    return chosen.length ? chosen : invoices;
  });
  protected readonly printing = signal<readonly Invoice[]>([]);

  protected save(): void {
    this.saver.saveCsv(
      this.texts.text('Invoices {year}', { year: this.year().year }),
      invoiceTable(this.meant(), (text) => this.texts.text(text)),
    );
  }
}

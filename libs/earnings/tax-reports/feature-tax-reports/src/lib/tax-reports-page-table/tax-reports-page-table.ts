import { Component, input, model } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import {
  INVOICE_KIND_OPTIONS,
  Invoice,
} from '@marketplace/entities/invoice/model';
import { InvoiceLabel } from '@marketplace/entities/invoice/ui';
import { TaxReportsPageItem } from '../tax-reports-page-item/tax-reports-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'earnings-tax-reports-page-table',
  imports: [
    ChoicePipe,
    DatePipe,
    InvoiceLabel,
    MoneyPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TaxReportsPageItem,
    TextPipe,
  ],
  templateUrl: './tax-reports-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class TaxReportsPageTable {
  readonly items = input.required<readonly Invoice[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = INVOICE_KIND_OPTIONS;
}

import { Component, input, model } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import { SupplierPrice } from '@marketplace/entities/supplier-price/model';
import { SupplierPriceLabel } from '@marketplace/entities/supplier-price/ui';
import { CostRecordsPageItem } from '../cost-records-page-item/cost-records-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'contract-pricing-cost-records-page-table',
  imports: [
    CostRecordsPageItem,
    DatePipe,
    MoneyPipe,
    NumberPipe,
    SortHeader,
    SortedBy,
    SupplierPriceLabel,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './cost-records-page-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
  `,
})
export class CostRecordsPageTable {
  readonly items = input.required<readonly SupplierPrice[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
}

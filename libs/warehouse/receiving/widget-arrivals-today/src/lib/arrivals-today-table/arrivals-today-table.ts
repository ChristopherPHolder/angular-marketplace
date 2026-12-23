import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { PurchaseOrder } from '@marketplace/entities/purchase-order/model';
import {
  PurchaseOrderLabel,
  PurchaseOrderTitlePipe,
} from '@marketplace/entities/purchase-order/ui';
import { ArrivalsTodayOptions } from '../arrivals-today-options';

/** Lines to compare, with the columns that say most. */
@Component({
  selector: 'warehouse-arrivals-today-table',
  imports: [
    DatePipe,
    MoneyPipe,
    PurchaseOrderLabel,
    PurchaseOrderTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './arrivals-today-table.html',
  styles: `
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
})
export class ArrivalsTodayTable {
  readonly options = input.required<ArrivalsTodayOptions>();
  readonly purchaseOrders = input.required<readonly PurchaseOrder[]>();
}

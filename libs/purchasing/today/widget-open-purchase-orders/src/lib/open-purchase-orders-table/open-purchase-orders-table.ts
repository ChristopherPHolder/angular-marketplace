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
import { OpenPurchaseOrdersOptions } from '../open-purchase-orders-options';

/** Lines to compare, with the columns that say most. */
@Component({
  selector: 'purchasing-open-purchase-orders-table',
  imports: [
    DatePipe,
    MoneyPipe,
    PurchaseOrderLabel,
    PurchaseOrderTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './open-purchase-orders-table.html',
  styles: `
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
})
export class OpenPurchaseOrdersTable {
  readonly options = input.required<OpenPurchaseOrdersOptions>();
  readonly purchaseOrders = input.required<readonly PurchaseOrder[]>();
}

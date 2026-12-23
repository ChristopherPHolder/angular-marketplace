import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { PurchaseOrder } from '@marketplace/entities/purchase-order/model';

import { PurchaseOrderLabel } from '../purchase-order-label/purchase-order-label';
import { PurchaseOrderTitlePipe } from '../purchase-order-title-pipe';

/** One purchase order on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-purchase-order-print-sheet',
  imports: [
    DatePipe,
    MoneyPipe,
    PurchaseOrderLabel,
    PurchaseOrderTitlePipe,
    TextPipe,
  ],
  templateUrl: './purchase-order-print-sheet.html',
  styleUrl: './purchase-order-print-sheet.scss',
})
export class PurchaseOrderPrintSheet {
  readonly purchaseOrder = input.required<PurchaseOrder>();

  protected print(): void {
    globalThis.print?.();
  }
}

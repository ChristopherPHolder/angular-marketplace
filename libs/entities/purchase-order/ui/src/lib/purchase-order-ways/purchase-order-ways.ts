import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { PurchaseOrder } from '@marketplace/entities/purchase-order/model';

import { PurchaseOrderBoard } from '../purchase-order-board/purchase-order-board';
import { PurchaseOrderMonth } from '../purchase-order-month/purchase-order-month';
import { PurchaseOrderTimeline } from '../purchase-order-timeline/purchase-order-timeline';
import { PurchaseOrderComparison } from '../purchase-order-comparison/purchase-order-comparison';
import { PurchaseOrderBreakdown } from '../purchase-order-breakdown/purchase-order-breakdown';
import { PurchaseOrderListSheet } from '../purchase-order-list-sheet/purchase-order-list-sheet';
import { PurchaseOrderBulk } from '../purchase-order-bulk/purchase-order-bulk';

/** The purchase orders of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-purchase-order-ways',
  imports: [
    PurchaseOrderBoard,
    PurchaseOrderBreakdown,
    PurchaseOrderBulk,
    PurchaseOrderComparison,
    PurchaseOrderListSheet,
    PurchaseOrderMonth,
    PurchaseOrderTimeline,
    TextPipe,
  ],
  templateUrl: './purchase-order-ways.html',
  styleUrl: './purchase-order-ways.scss',
})
export class PurchaseOrderWays {
  readonly purchaseOrders = input.required<readonly PurchaseOrder[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: PurchaseOrder['status'];
  }>();

  protected readonly way = signal('list');
}

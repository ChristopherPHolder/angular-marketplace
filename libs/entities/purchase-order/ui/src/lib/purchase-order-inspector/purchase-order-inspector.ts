import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { PurchaseOrder } from '@marketplace/entities/purchase-order/model';

import { PurchaseOrderDetailPanel } from '../purchase-order-detail-panel/purchase-order-detail-panel';
import { PurchaseOrderPrintSheet } from '../purchase-order-print-sheet/purchase-order-print-sheet';
import { PurchaseOrderQuickEdit } from '../purchase-order-quick-edit/purchase-order-quick-edit';
import { PurchaseOrderActivity } from '../purchase-order-activity/purchase-order-activity';
import { PurchaseOrderFlow } from '../purchase-order-flow/purchase-order-flow';

/** More ways to look at one purchase order. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-purchase-order-inspector',
  imports: [
    PurchaseOrderActivity,
    PurchaseOrderDetailPanel,
    PurchaseOrderFlow,
    PurchaseOrderPrintSheet,
    PurchaseOrderQuickEdit,
    TextPipe,
  ],
  templateUrl: './purchase-order-inspector.html',
  styleUrl: './purchase-order-inspector.scss',
})
export class PurchaseOrderInspector {
  readonly purchaseOrder = input.required<PurchaseOrder>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<PurchaseOrder>>();

  protected readonly way = signal('');
}

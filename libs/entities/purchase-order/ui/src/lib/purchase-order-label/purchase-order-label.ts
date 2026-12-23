import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  PURCHASE_ORDER_STATUSES,
  PurchaseOrder,
  purchaseOrderOption,
} from '@marketplace/entities/purchase-order/model';

/** Where it stands, in a word and a color: draft, to approve, approved, ordered, partly here, received, cancelled. */
@Component({
  selector: 'entity-purchase-order-label',
  imports: [Badge, TextPipe],
  templateUrl: './purchase-order-label.html',
  styleUrl: './purchase-order-label.scss',
})
export class PurchaseOrderLabel {
  readonly purchaseOrder = input.required<PurchaseOrder>();

  protected readonly status = computed(() =>
    purchaseOrderOption(PURCHASE_ORDER_STATUSES, this.purchaseOrder().status),
  );
}

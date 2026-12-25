import { Component, computed, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import {
  PurchaseOrder,
  isPurchaseOrderLate,
  openQuantity,
} from '@marketplace/entities/purchase-order/model';

/** What people look for in a purchase order. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-purchase-order-highlight',
  imports: [Icon, MoneyPipe, TextPipe],
  templateUrl: './purchase-order-highlight.html',
  styleUrl: './purchase-order-highlight.scss',
})
export class PurchaseOrderHighlight {
  readonly purchaseOrder = input.required<PurchaseOrder>();

  protected readonly open = computed(() => openQuantity(this.purchaseOrder()));
  protected readonly isLate = computed(() =>
    isPurchaseOrderLate(this.purchaseOrder()),
  );
}

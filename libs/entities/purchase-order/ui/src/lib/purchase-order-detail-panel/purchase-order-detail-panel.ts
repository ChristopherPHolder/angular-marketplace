import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { PurchaseOrder } from '@marketplace/entities/purchase-order/model';

import { PurchaseOrderTitlePipe } from '../purchase-order-title-pipe';

/** Everything about one purchase order beside a list, in groups that fold. */
@Component({
  selector: 'entity-purchase-order-detail-panel',
  imports: [DatePipe, MoneyPipe, PurchaseOrderTitlePipe, TextPipe],
  templateUrl: './purchase-order-detail-panel.html',
  styleUrl: './purchase-order-detail-panel.scss',
})
export class PurchaseOrderDetailPanel {
  readonly purchaseOrder = input.required<PurchaseOrder>();

  protected readonly copied = signal(false);

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.purchaseOrder().id);
    this.copied.set(true);
  }
}

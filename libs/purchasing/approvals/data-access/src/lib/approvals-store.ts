import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import {
  PurchaseOrder,
  PurchaseOrderDraft,
} from '@marketplace/entities/purchase-order/model';
import {
  PurchaseOrderLoader,
  PurchaseOrderRepository,
} from '@marketplace/entities/purchase-order/data-access';
import { PurchaseOrdersStore } from '@marketplace/purchasing/purchase-orders/data-access';

/** Orders that need a second pair of eyes. */
@Service()
export class ApprovalsStore extends KindStore<
  PurchaseOrder,
  PurchaseOrderDraft
> {
  protected readonly domain = 'purchasing/approvals';
  protected readonly loader = inject(PurchaseOrderLoader);
  protected readonly repository = inject(PurchaseOrderRepository);
  protected override readonly moves = ['approved', 'cancelled'] as const;
  protected override readonly hears = ['budget.exceeded'];
  protected override readonly leavesTracesIn = [inject(PurchaseOrdersStore)];
}

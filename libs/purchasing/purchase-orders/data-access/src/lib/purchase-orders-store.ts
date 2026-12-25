import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  PurchaseOrder,
  PurchaseOrderDraft,
} from '@marketplace/entities/purchase-order/model';
import {
  PurchaseOrderLoader,
  PurchaseOrderRepository,
} from '@marketplace/entities/purchase-order/data-access';
import { SuppliersStore } from '@marketplace/purchasing/suppliers/data-access';
import { SupplierLoader } from '@marketplace/entities/supplier/data-access';

/** What has been ordered. */
@Service()
export class PurchaseOrdersStore extends KindStore<
  PurchaseOrder,
  PurchaseOrderDraft
> {
  protected readonly domain = 'purchasing/purchase-orders';
  protected readonly loader = inject(PurchaseOrderLoader);
  protected readonly repository = inject(PurchaseOrderRepository);
  protected override readonly moves = ['ordered', 'cancelled'] as const;
  protected override readonly hears = ['goods.received', 'purchase.approved'];
  protected override readonly leavesTracesIn = [inject(SuppliersStore)];
  readonly suppliers = moreOf(SupplierLoader);
  readonly supplier = oneOf(SupplierLoader);
}

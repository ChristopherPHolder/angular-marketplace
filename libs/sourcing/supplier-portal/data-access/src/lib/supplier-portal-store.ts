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
import { SupplierLoader } from '@marketplace/entities/supplier/data-access';

/** What a supplier sees about its buyers. */
@Service()
export class SupplierPortalStore extends KindStore<
  PurchaseOrder,
  PurchaseOrderDraft
> {
  protected readonly domain = 'sourcing/supplier-portal';
  protected readonly loader = inject(PurchaseOrderLoader);
  protected readonly repository = inject(PurchaseOrderRepository);
  protected override readonly moves = [
    'approved',
    'ordered',
    'received',
  ] as const;
  readonly suppliers = moreOf(SupplierLoader);
  readonly supplier = oneOf(SupplierLoader);
}

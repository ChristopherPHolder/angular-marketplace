import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  PurchaseOrder,
  PurchaseOrderDraft,
  PURCHASE_ORDER_KIND,
} from '@marketplace/entities/purchase-order/model';

/** The purchase orders of the current market, from our own backend. */
@Service()
export class PurchaseOrderRepository extends KindRepository<
  PurchaseOrder,
  PurchaseOrderDraft
> {
  readonly kind = PURCHASE_ORDER_KIND;
}

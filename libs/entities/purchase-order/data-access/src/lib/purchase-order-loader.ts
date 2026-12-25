import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { PurchaseOrder } from '@marketplace/entities/purchase-order/model';
import { PurchaseOrderRepository } from './purchase-order-repository';

/** Loads purchase orders for a page, and follows what is asked for. */
@Service()
export class PurchaseOrderLoader extends KindLoader<PurchaseOrder> {
  protected readonly repository = inject(PurchaseOrderRepository);
}

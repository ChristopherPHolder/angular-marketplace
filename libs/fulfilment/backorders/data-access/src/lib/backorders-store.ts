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
import { OrderLoader } from '@marketplace/entities/order/data-access';

/** Sold, but still on the way to us. */
@Service()
export class BackordersStore extends KindStore<
  PurchaseOrder,
  PurchaseOrderDraft
> {
  protected readonly domain = 'fulfilment/backorders';
  protected readonly loader = inject(PurchaseOrderLoader);
  protected readonly repository = inject(PurchaseOrderRepository);
  protected override readonly moves = ['ordered', 'cancelled'] as const;
  readonly orders = moreOf(OrderLoader);
  readonly order = oneOf(OrderLoader);
}

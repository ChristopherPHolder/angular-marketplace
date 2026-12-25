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
import { StockStore } from '@marketplace/warehouse/stock/data-access';
import { StockItemLoader } from '@marketplace/entities/stock-item/data-access';

/** Taking in what was ordered. */
@Service()
export class ReceivingStore extends KindStore<
  PurchaseOrder,
  PurchaseOrderDraft
> {
  protected readonly domain = 'warehouse/receiving';
  protected readonly loader = inject(PurchaseOrderLoader);
  protected readonly repository = inject(PurchaseOrderRepository);
  protected override readonly moves = ['partly-received', 'received'] as const;
  protected override readonly leavesTracesIn = [inject(StockStore)];
  readonly stockItems = moreOf(StockItemLoader);
  readonly stockItem = oneOf(StockItemLoader);
}

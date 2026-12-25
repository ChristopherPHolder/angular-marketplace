import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  StockItem,
  StockItemDraft,
} from '@marketplace/entities/stock-item/model';
import {
  StockItemLoader,
  StockItemRepository,
} from '@marketplace/entities/stock-item/data-access';
import { PurchaseOrdersStore } from '@marketplace/purchasing/purchase-orders/data-access';
import { SupplierLoader } from '@marketplace/entities/supplier/data-access';

/** Ordering before the shelf is empty. */
@Service()
export class ReorderingStore extends KindStore<StockItem, StockItemDraft> {
  protected readonly domain = 'purchasing/reordering';
  protected readonly loader = inject(StockItemLoader);
  protected readonly repository = inject(StockItemRepository);
  protected override readonly hears = ['stock.low'];
  protected override readonly leavesTracesIn = [inject(PurchaseOrdersStore)];
  readonly suppliers = moreOf(SupplierLoader);
  readonly supplier = oneOf(SupplierLoader);
}

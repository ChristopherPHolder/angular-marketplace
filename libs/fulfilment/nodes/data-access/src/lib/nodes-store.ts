import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Store, StoreDraft } from '@marketplace/entities/store/model';
import {
  StoreLoader,
  StoreRepository,
} from '@marketplace/entities/store/data-access';
import { StockItemLoader } from '@marketplace/entities/stock-item/data-access';

/** Warehouses and shops that send parcels. */
@Service()
export class NodesStore extends KindStore<Store, StoreDraft> {
  protected readonly domain = 'fulfilment/nodes';
  protected readonly loader = inject(StoreLoader);
  protected readonly repository = inject(StoreRepository);
  protected override readonly moves = ['open', 'on-a-break', 'closed'] as const;
  readonly stockItems = moreOf(StockItemLoader);
  readonly stockItem = oneOf(StockItemLoader);
}

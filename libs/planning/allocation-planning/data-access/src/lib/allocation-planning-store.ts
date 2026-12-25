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
import { StoreLoader } from '@marketplace/entities/store/data-access';

/** Deciding which shop gets how much. */
@Service()
export class AllocationPlanningStore extends KindStore<
  StockItem,
  StockItemDraft
> {
  protected readonly domain = 'planning/allocation-planning';
  protected readonly loader = inject(StockItemLoader);
  protected readonly repository = inject(StockItemRepository);
  protected override readonly moves = [
    'available',
    'checking',
    'blocked',
  ] as const;
  readonly stores = moreOf(StoreLoader);
  readonly shop = oneOf(StoreLoader);
}

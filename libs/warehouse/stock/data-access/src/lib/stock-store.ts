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
import { PlacesStore } from '@marketplace/warehouse/places/data-access';
import { StoragePlaceLoader } from '@marketplace/entities/storage-place/data-access';

/** How much there is of everything. */
@Service()
export class StockStore extends KindStore<StockItem, StockItemDraft> {
  protected readonly domain = 'warehouse/stock';
  protected readonly loader = inject(StockItemLoader);
  protected readonly repository = inject(StockItemRepository);
  protected override readonly moves = [
    'blocked',
    'available',
    'written-off',
  ] as const;
  protected override readonly hears = ['recall.started'];
  protected override readonly leavesTracesIn = [inject(PlacesStore)];
  readonly storagePlaces = moreOf(StoragePlaceLoader);
  readonly storagePlace = oneOf(StoragePlaceLoader);
}

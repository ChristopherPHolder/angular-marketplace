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
import { VehicleLoader } from '@marketplace/entities/vehicle/data-access';

/** What each van carries. */
@Service()
export class PartsOnVanStore extends KindStore<StockItem, StockItemDraft> {
  protected readonly domain = 'field-service/parts-on-van';
  protected readonly loader = inject(StockItemLoader);
  protected readonly repository = inject(StockItemRepository);
  protected override readonly moves = [
    'available',
    'checking',
    'blocked',
  ] as const;
  readonly vehicles = moreOf(VehicleLoader);
  readonly vehicle = oneOf(VehicleLoader);
}

import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  StockMovement,
  StockMovementDraft,
} from '@marketplace/entities/stock-movement/model';
import {
  StockMovementLoader,
  StockMovementRepository,
} from '@marketplace/entities/stock-movement/data-access';
import { StockStore } from '@marketplace/warehouse/stock/data-access';
import { StockItemLoader } from '@marketplace/entities/stock-item/data-access';

/** Every time something changes its place. */
@Service()
export class MovementsStore extends KindStore<
  StockMovement,
  StockMovementDraft
> {
  protected readonly domain = 'warehouse/movements';
  protected readonly loader = inject(StockMovementLoader);
  protected readonly repository = inject(StockMovementRepository);
  protected override readonly moves = ['done', 'cancelled'] as const;
  protected override readonly leavesTracesIn = [inject(StockStore)];
  readonly stockItems = moreOf(StockItemLoader);
  readonly stockItem = oneOf(StockItemLoader);
}

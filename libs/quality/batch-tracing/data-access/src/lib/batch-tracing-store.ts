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
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** Where each batch came from and went. */
@Service()
export class BatchTracingStore extends KindStore<
  StockMovement,
  StockMovementDraft
> {
  protected readonly domain = 'quality/batch-tracing';
  protected readonly loader = inject(StockMovementLoader);
  protected readonly repository = inject(StockMovementRepository);
  protected override readonly moves = ['done', 'cancelled'] as const;
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}

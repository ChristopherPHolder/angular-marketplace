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
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** What happens to goods after inspection. */
@Service()
export class DispositionStore extends KindStore<StockItem, StockItemDraft> {
  protected readonly domain = 'returns-center/disposition';
  protected readonly loader = inject(StockItemLoader);
  protected readonly repository = inject(StockItemRepository);
  protected override readonly moves = [
    'blocked',
    'available',
    'written-off',
  ] as const;
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}

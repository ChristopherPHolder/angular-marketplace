import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Task, TaskDraft } from '@marketplace/entities/task/model';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import { PlacesStore } from '@marketplace/warehouse/places/data-access';
import { StockStore } from '@marketplace/warehouse/stock/data-access';
import { StockItemLoader } from '@marketplace/entities/stock-item/data-access';

/** Counting what is really there. */
@Service()
export class StocktakingStore extends KindStore<Task, TaskDraft> {
  protected readonly domain = 'warehouse/stocktaking';
  protected readonly loader = inject(TaskLoader);
  protected readonly repository = inject(TaskRepository);
  protected override readonly moves = ['doing', 'done'] as const;
  protected override readonly leavesTracesIn = [
    inject(PlacesStore),
    inject(StockStore),
  ];
  readonly stockItems = moreOf(StockItemLoader);
  readonly stockItem = oneOf(StockItemLoader);
}

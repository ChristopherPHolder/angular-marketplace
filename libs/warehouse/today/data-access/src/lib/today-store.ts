import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Task, TaskDraft } from '@marketplace/entities/task/model';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import { StockItemLoader } from '@marketplace/entities/stock-item/data-access';

/** What the warehouse has to do today. */
@Service()
export class TodayStore extends KindStore<Task, TaskDraft> {
  protected readonly domain = 'warehouse/today';
  protected readonly loader = inject(TaskLoader);
  protected readonly repository = inject(TaskRepository);
  protected override readonly moves = ['doing', 'done'] as const;
  readonly stockItems = moreOf(StockItemLoader);
  readonly stockItem = oneOf(StockItemLoader);
}

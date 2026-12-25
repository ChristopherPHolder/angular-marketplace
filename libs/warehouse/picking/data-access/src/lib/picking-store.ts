import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Task, TaskDraft } from '@marketplace/entities/task/model';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import { StockStore } from '@marketplace/warehouse/stock/data-access';
import { OrderLoader } from '@marketplace/entities/order/data-access';

/** Fetching what was ordered. */
@Service()
export class PickingStore extends KindStore<Task, TaskDraft> {
  protected readonly domain = 'warehouse/picking';
  protected readonly loader = inject(TaskLoader);
  protected readonly repository = inject(TaskRepository);
  protected override readonly moves = ['doing', 'done'] as const;
  protected override readonly hears = ['order.placed'];
  protected override readonly leavesTracesIn = [inject(StockStore)];
  readonly orders = moreOf(OrderLoader);
  readonly order = oneOf(OrderLoader);
}

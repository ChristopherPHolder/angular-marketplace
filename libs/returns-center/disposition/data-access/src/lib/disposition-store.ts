import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { StockItemLoader } from '@marketplace/entities/stock-item/data-access';
import { StockItem } from '@marketplace/entities/stock-item/model';
import { TaskLoader } from '@marketplace/entities/task/data-access';
import { Task } from '@marketplace/entities/task/model';

/** Finds what the disposition of a page show. */
@Service()
export class DispositionStore {
  private readonly stockItemsLoader = inject(StockItemLoader);
  private readonly tasksLoader = inject(TaskLoader);

  stockItems(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<StockItem> | undefined> {
    return this.stockItemsLoader.list(request);
  }

  stockItem(id: () => string | undefined): ResourceRef<StockItem | undefined> {
    return this.stockItemsLoader.one(id);
  }

  tasks(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Task> | undefined> {
    return this.tasksLoader.list(request);
  }

  task(id: () => string | undefined): ResourceRef<Task | undefined> {
    return this.tasksLoader.one(id);
  }
}

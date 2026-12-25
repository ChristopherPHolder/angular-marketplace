import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Task, TaskDraft } from '@marketplace/entities/task/model';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import { SellerLoader } from '@marketplace/entities/seller/data-access';

/** What a seller should do to do well. */
@Service()
export class HomeStore extends KindStore<Task, TaskDraft> {
  protected readonly domain = 'seller-success/home';
  protected readonly loader = inject(TaskLoader);
  protected readonly repository = inject(TaskRepository);
  protected override readonly moves = ['doing', 'done'] as const;
  readonly sellers = moreOf(SellerLoader);
  readonly seller = oneOf(SellerLoader);
}

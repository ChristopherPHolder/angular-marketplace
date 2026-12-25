import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Task, TaskDraft } from '@marketplace/entities/task/model';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import { ArticleLoader } from '@marketplace/entities/article/data-access';

/** Where the people who write and publish start their day. */
@Service()
export class HomeStore extends KindStore<Task, TaskDraft> {
  protected readonly domain = 'content/home';
  protected readonly loader = inject(TaskLoader);
  protected readonly repository = inject(TaskRepository);
  protected override readonly moves = ['done', 'cancelled'] as const;
  readonly articles = moreOf(ArticleLoader);
  readonly article = oneOf(ArticleLoader);
}

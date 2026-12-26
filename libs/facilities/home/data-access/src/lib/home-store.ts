import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Task, TaskDraft } from '@marketplace/entities/task/model';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import { AssetLoader } from '@marketplace/entities/asset/data-access';

/** Repairs and jobs around the buildings. */
@Service()
export class HomeStore extends KindStore<Task, TaskDraft> {
  protected readonly domain = 'facilities/home';
  protected readonly loader = inject(TaskLoader);
  protected readonly repository = inject(TaskRepository);
  protected override readonly moves = [
    'doing',
    'waiting',
    'done',
    'cancelled',
  ] as const;
  readonly assets = moreOf(AssetLoader);
  readonly asset = oneOf(AssetLoader);
}

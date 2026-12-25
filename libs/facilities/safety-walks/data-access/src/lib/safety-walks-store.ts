import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Task, TaskDraft } from '@marketplace/entities/task/model';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import { DocumentLoader } from '@marketplace/entities/document/data-access';

/** Walking through and writing down hazards. */
@Service()
export class SafetyWalksStore extends KindStore<Task, TaskDraft> {
  protected readonly domain = 'facilities/safety-walks';
  protected readonly loader = inject(TaskLoader);
  protected readonly repository = inject(TaskRepository);
  protected override readonly moves = ['doing', 'done', 'cancelled'] as const;
  readonly documents = moreOf(DocumentLoader);
  readonly document = oneOf(DocumentLoader);
}

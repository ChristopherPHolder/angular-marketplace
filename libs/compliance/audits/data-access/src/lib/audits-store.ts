import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Task, TaskDraft } from '@marketplace/entities/task/model';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import { RecordsStore } from '@marketplace/compliance/records/data-access';
import { DocumentLoader } from '@marketplace/entities/document/data-access';

/** Being checked, and being ready for it. */
@Service()
export class AuditsStore extends KindStore<Task, TaskDraft> {
  protected readonly domain = 'compliance/audits';
  protected readonly loader = inject(TaskLoader);
  protected readonly repository = inject(TaskRepository);
  protected override readonly moves = ['doing', 'done', 'cancelled'] as const;
  protected override readonly leavesTracesIn = [inject(RecordsStore)];
  readonly documents = moreOf(DocumentLoader);
  readonly document = oneOf(DocumentLoader);
}

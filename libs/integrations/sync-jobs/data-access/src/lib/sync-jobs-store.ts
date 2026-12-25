import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { SyncRun, SyncRunDraft } from '@marketplace/entities/sync-run/model';
import {
  SyncRunLoader,
  SyncRunRepository,
} from '@marketplace/entities/sync-run/data-access';
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** Runs that carry data back and forth. */
@Service()
export class SyncJobsStore extends KindStore<SyncRun, SyncRunDraft> {
  protected readonly domain = 'integrations/sync-jobs';
  protected readonly loader = inject(SyncRunLoader);
  protected readonly repository = inject(SyncRunRepository);
  protected override readonly moves = ['running'] as const;
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}

import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Task, TaskDraft } from '@marketplace/entities/task/model';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import { LedgerAccountLoader } from '@marketplace/entities/ledger-account/data-access';

/** Closing the books at the end of a month. */
@Service()
export class PeriodCloseStore extends KindStore<Task, TaskDraft> {
  protected readonly domain = 'treasury/period-close';
  protected readonly loader = inject(TaskLoader);
  protected readonly repository = inject(TaskRepository);
  protected override readonly moves = ['doing', 'waiting', 'done'] as const;
  readonly ledgerAccounts = moreOf(LedgerAccountLoader);
  readonly ledgerAccount = oneOf(LedgerAccountLoader);
}

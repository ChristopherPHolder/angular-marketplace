import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Task, TaskDraft } from '@marketplace/entities/task/model';
import {
  TaskLoader,
  TaskRepository,
} from '@marketplace/entities/task/data-access';
import { LedgerStore } from '@marketplace/finance/ledger/data-access';
import { LedgerEntryLoader } from '@marketplace/entities/ledger-entry/data-access';

/** Closing the books of a month. */
@Service()
export class MonthEndStore extends KindStore<Task, TaskDraft> {
  protected readonly domain = 'finance/month-end';
  protected readonly loader = inject(TaskLoader);
  protected readonly repository = inject(TaskRepository);
  protected override readonly moves = ['done'] as const;
  protected override readonly leavesTracesIn = [inject(LedgerStore)];
  readonly ledgerEntries = moreOf(LedgerEntryLoader);
  readonly ledgerEntry = oneOf(LedgerEntryLoader);
}

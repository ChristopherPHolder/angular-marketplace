import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Repair, RepairDraft } from '@marketplace/entities/repair/model';
import {
  RepairLoader,
  RepairRepository,
} from '@marketplace/entities/repair/data-access';
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** The workshop today. */
@Service()
export class TodayStore extends KindStore<Repair, RepairDraft> {
  protected readonly domain = 'repairs/today';
  protected readonly loader = inject(RepairLoader);
  protected readonly repository = inject(RepairRepository);
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}

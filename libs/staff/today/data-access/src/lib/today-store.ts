import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Shift, ShiftDraft } from '@marketplace/entities/shift/model';
import {
  ShiftLoader,
  ShiftRepository,
} from '@marketplace/entities/shift/data-access';
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** Your day at work. */
@Service()
export class TodayStore extends KindStore<Shift, ShiftDraft> {
  protected readonly domain = 'staff/today';
  protected readonly loader = inject(ShiftLoader);
  protected readonly repository = inject(ShiftRepository);
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}

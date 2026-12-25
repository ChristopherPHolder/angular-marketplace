import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Shift, ShiftDraft } from '@marketplace/entities/shift/model';
import {
  ShiftLoader,
  ShiftRepository,
} from '@marketplace/entities/shift/data-access';
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** Who works at an event. */
@Service()
export class CrewStore extends KindStore<Shift, ShiftDraft> {
  protected readonly domain = 'venues/crew';
  protected readonly loader = inject(ShiftLoader);
  protected readonly repository = inject(ShiftRepository);
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}

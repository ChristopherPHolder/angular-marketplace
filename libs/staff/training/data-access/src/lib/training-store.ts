import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Training, TrainingDraft } from '@marketplace/entities/training/model';
import {
  TrainingLoader,
  TrainingRepository,
} from '@marketplace/entities/training/data-access';
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Courses people take. */
@Service()
export class TrainingStore extends KindStore<Training, TrainingDraft> {
  protected readonly domain = 'staff/training';
  protected readonly loader = inject(TrainingLoader);
  protected readonly repository = inject(TrainingRepository);
  protected override readonly moves = ['booked', 'passed'] as const;
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}

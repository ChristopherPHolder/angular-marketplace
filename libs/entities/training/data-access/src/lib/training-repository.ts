import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Training,
  TrainingDraft,
  TRAINING_KIND,
} from '@marketplace/entities/training/model';

/** The trainings of the current market, from our own backend. */
@Service()
export class TrainingRepository extends KindRepository<
  Training,
  TrainingDraft
> {
  readonly kind = TRAINING_KIND;
}

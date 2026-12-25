import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Training } from '@marketplace/entities/training/model';
import { TrainingRepository } from './training-repository';

/** Loads trainings for a page, and follows what is asked for. */
@Service()
export class TrainingLoader extends KindLoader<Training> {
  protected readonly repository = inject(TrainingRepository);
}

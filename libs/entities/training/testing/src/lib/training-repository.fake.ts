import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { TrainingRepository } from '@marketplace/entities/training/data-access';
import {
  Training,
  TrainingDraft,
  TRAINING_KIND,
} from '@marketplace/entities/training/model';
import { trainingMother } from './training.mother';

/** Keeps trainings in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class TrainingRepositoryFake extends KindRepositoryFake<
  Training,
  TrainingDraft
> {
  readonly kind = TRAINING_KIND;
  protected readonly mother = trainingMother;
}

export function provideTrainingRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    TrainingRepositoryFake,
    { provide: TrainingRepository, useExisting: TrainingRepositoryFake },
  ]);
}

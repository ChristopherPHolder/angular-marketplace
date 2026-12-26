import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Experiment } from '@marketplace/entities/experiment/model';
import { ExperimentRepository } from './experiment-repository';

/** Loads experiments for a page, and follows what is asked for. */
@Service()
export class ExperimentLoader extends KindLoader<Experiment> {
  protected readonly repository = inject(ExperimentRepository);
}

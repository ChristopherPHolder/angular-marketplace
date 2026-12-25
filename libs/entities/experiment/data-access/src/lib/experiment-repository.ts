import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Experiment,
  ExperimentDraft,
  EXPERIMENT_KIND,
} from '@marketplace/entities/experiment/model';

/** The experiments of the current market, from our own backend. */
@Service()
export class ExperimentRepository extends KindRepository<
  Experiment,
  ExperimentDraft
> {
  readonly kind = EXPERIMENT_KIND;
}

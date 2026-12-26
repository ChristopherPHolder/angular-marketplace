import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  Experiment,
  ExperimentDraft,
} from '@marketplace/entities/experiment/model';
import {
  ExperimentLoader,
  ExperimentRepository,
} from '@marketplace/entities/experiment/data-access';
import { PlanLoader } from '@marketplace/entities/plan/data-access';

/** Trying a decision on paper first. */
@Service()
export class ScenariosStore extends KindStore<Experiment, ExperimentDraft> {
  protected readonly domain = 'planning/scenarios';
  protected readonly loader = inject(ExperimentLoader);
  protected readonly repository = inject(ExperimentRepository);
  protected override readonly moves = [
    'running',
    'paused',
    'finished',
  ] as const;
  readonly plans = moreOf(PlanLoader);
  readonly chosenPlan = oneOf(PlanLoader);
}

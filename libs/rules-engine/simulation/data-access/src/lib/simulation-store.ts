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
import { BusinessRuleLoader } from '@marketplace/entities/business-rule/data-access';

/** Trying a change on old data before real people meet it. */
@Service()
export class SimulationStore extends KindStore<Experiment, ExperimentDraft> {
  protected readonly domain = 'rules-engine/simulation';
  protected readonly loader = inject(ExperimentLoader);
  protected readonly repository = inject(ExperimentRepository);
  protected override readonly moves = ['running'] as const;
  readonly businessRules = moreOf(BusinessRuleLoader);
  readonly businessRule = oneOf(BusinessRuleLoader);
}

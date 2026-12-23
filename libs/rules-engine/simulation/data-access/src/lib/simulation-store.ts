import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { BusinessRuleLoader } from '@marketplace/entities/business-rule/data-access';
import { BusinessRule } from '@marketplace/entities/business-rule/model';
import { ExperimentLoader } from '@marketplace/entities/experiment/data-access';
import { Experiment } from '@marketplace/entities/experiment/model';

/** Finds what the simulation of a page show. */
@Service()
export class SimulationStore {
  private readonly experimentsLoader = inject(ExperimentLoader);
  private readonly businessRulesLoader = inject(BusinessRuleLoader);

  experiments(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Experiment> | undefined> {
    return this.experimentsLoader.list(request);
  }

  experiment(
    id: () => string | undefined,
  ): ResourceRef<Experiment | undefined> {
    return this.experimentsLoader.one(id);
  }

  businessRules(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<BusinessRule> | undefined> {
    return this.businessRulesLoader.list(request);
  }

  businessRule(
    id: () => string | undefined,
  ): ResourceRef<BusinessRule | undefined> {
    return this.businessRulesLoader.one(id);
  }
}

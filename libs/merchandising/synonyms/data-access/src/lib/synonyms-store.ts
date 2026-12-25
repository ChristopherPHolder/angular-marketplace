import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  BusinessRule,
  BusinessRuleDraft,
} from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleLoader,
  BusinessRuleRepository,
} from '@marketplace/entities/business-rule/data-access';
import { MetricLoader } from '@marketplace/entities/metric/data-access';

/** Words that mean the same, so no search comes back empty. */
@Service()
export class SynonymsStore extends KindStore<BusinessRule, BusinessRuleDraft> {
  protected readonly domain = 'merchandising/synonyms';
  protected readonly loader = inject(BusinessRuleLoader);
  protected readonly repository = inject(BusinessRuleRepository);
  readonly metrics = moreOf(MetricLoader);
  readonly metric = oneOf(MetricLoader);
}

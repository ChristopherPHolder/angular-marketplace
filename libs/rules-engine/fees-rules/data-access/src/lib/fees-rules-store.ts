import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import {
  BusinessRule,
  BusinessRuleDraft,
} from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleLoader,
  BusinessRuleRepository,
} from '@marketplace/entities/business-rule/data-access';

/** Extra charges, and who is spared them. */
@Service()
export class FeesRulesStore extends KindStore<BusinessRule, BusinessRuleDraft> {
  protected readonly domain = 'rules-engine/fees-rules';
  protected readonly loader = inject(BusinessRuleLoader);
  protected readonly repository = inject(BusinessRuleRepository);
}

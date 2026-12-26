import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  BusinessRule,
  BusinessRuleDraft,
  BUSINESS_RULE_KIND,
} from '@marketplace/entities/business-rule/model';

/** The rules of the current market, from our own backend. */
@Service()
export class BusinessRuleRepository extends KindRepository<
  BusinessRule,
  BusinessRuleDraft
> {
  readonly kind = BUSINESS_RULE_KIND;
}

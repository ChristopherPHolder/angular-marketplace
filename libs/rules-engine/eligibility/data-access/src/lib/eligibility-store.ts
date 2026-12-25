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
import { UserLoader } from '@marketplace/entities/user/data-access';

/** Who may use an offer, a service or a way to pay. */
@Service()
export class EligibilityStore extends KindStore<
  BusinessRule,
  BusinessRuleDraft
> {
  protected readonly domain = 'rules-engine/eligibility';
  protected readonly loader = inject(BusinessRuleLoader);
  protected readonly repository = inject(BusinessRuleRepository);
  readonly users = moreOf(UserLoader);
  readonly user = oneOf(UserLoader);
}

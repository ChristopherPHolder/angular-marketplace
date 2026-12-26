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
import { ReleaseLoader } from '@marketplace/entities/release/data-access';

/** Sets of rules that steer the market without a release. */
@Service()
export class HomeStore extends KindStore<BusinessRule, BusinessRuleDraft> {
  protected readonly domain = 'rules-engine/home';
  protected readonly loader = inject(BusinessRuleLoader);
  protected readonly repository = inject(BusinessRuleRepository);
  readonly releases = moreOf(ReleaseLoader);
  readonly release = oneOf(ReleaseLoader);
}

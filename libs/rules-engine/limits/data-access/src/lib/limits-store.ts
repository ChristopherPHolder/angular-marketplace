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
import { OrderLoader } from '@marketplace/entities/order/data-access';

/** How much one shopper may buy. */
@Service()
export class LimitsStore extends KindStore<BusinessRule, BusinessRuleDraft> {
  protected readonly domain = 'rules-engine/limits';
  protected readonly loader = inject(BusinessRuleLoader);
  protected readonly repository = inject(BusinessRuleRepository);
  readonly orders = moreOf(OrderLoader);
  readonly order = oneOf(OrderLoader);
}

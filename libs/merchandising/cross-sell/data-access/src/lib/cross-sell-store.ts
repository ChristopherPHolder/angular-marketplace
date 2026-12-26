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
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** What is offered next to what. */
@Service()
export class CrossSellStore extends KindStore<BusinessRule, BusinessRuleDraft> {
  protected readonly domain = 'merchandising/cross-sell';
  protected readonly loader = inject(BusinessRuleLoader);
  protected readonly repository = inject(BusinessRuleRepository);
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}

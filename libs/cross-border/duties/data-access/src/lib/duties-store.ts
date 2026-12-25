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
import { CategoryLoader } from '@marketplace/entities/category/data-access';

/** Charges at the border, and the price after them. */
@Service()
export class DutiesStore extends KindStore<BusinessRule, BusinessRuleDraft> {
  protected readonly domain = 'cross-border/duties';
  protected readonly loader = inject(BusinessRuleLoader);
  protected readonly repository = inject(BusinessRuleRepository);
  readonly categories = moreOf(CategoryLoader);
  readonly category = oneOf(CategoryLoader);
}

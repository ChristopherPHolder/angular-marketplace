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

/** The lowest prices anyone may quote. */
@Service()
export class PriceFloorsStore extends KindStore<
  BusinessRule,
  BusinessRuleDraft
> {
  protected readonly domain = 'contract-pricing/price-floors';
  protected readonly loader = inject(BusinessRuleLoader);
  protected readonly repository = inject(BusinessRuleRepository);
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}

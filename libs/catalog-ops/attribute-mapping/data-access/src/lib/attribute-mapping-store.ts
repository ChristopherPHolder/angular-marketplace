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

/** Turning suppliers' words into ours. */
@Service()
export class AttributeMappingStore extends KindStore<
  BusinessRule,
  BusinessRuleDraft
> {
  protected readonly domain = 'catalog-ops/attribute-mapping';
  protected readonly loader = inject(BusinessRuleLoader);
  protected readonly repository = inject(BusinessRuleRepository);
  readonly categories = moreOf(CategoryLoader);
  readonly category = oneOf(CategoryLoader);
}

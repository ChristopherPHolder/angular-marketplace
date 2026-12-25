import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { BusinessRule } from '@marketplace/entities/business-rule/model';
import { BusinessRuleRepository } from './business-rule-repository';

/** Loads rules for a page, and follows what is asked for. */
@Service()
export class BusinessRuleLoader extends KindLoader<BusinessRule> {
  protected readonly repository = inject(BusinessRuleRepository);
}

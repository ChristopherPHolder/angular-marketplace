import { Component, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { BusinessRule } from '@marketplace/entities/business-rule/model';

/** What people look for in a rule. Every larger view has it in it. */
@Component({
  selector: 'entity-business-rule-highlight',
  imports: [Icon],
  templateUrl: './business-rule-highlight.html',
  styleUrl: './business-rule-highlight.scss',
})
export class BusinessRuleHighlight {
  readonly businessRule = input.required<BusinessRule>();
}

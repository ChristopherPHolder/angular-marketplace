import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  BUSINESS_RULE_STATUSES,
  BusinessRule,
  businessRuleOption,
} from '@marketplace/entities/business-rule/model';

/** Where it stands, in a word and a color: draft, being tried, live, switched off. */
@Component({
  selector: 'entity-business-rule-label',
  imports: [Badge, TextPipe],
  templateUrl: './business-rule-label.html',
  styleUrl: './business-rule-label.scss',
})
export class BusinessRuleLabel {
  readonly businessRule = input.required<BusinessRule>();

  protected readonly status = computed(() =>
    businessRuleOption(BUSINESS_RULE_STATUSES, this.businessRule().status),
  );
}

import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  BUSINESS_RULE_STATUSES,
  BusinessRule,
  nextBusinessRuleStatuses,
} from '@marketplace/entities/business-rule/model';

/** Every status one rule can have, where it is now and what may come next. */
@Component({
  selector: 'entity-business-rule-flow',
  imports: [TextPipe],
  templateUrl: './business-rule-flow.html',
  styleUrl: './business-rule-flow.scss',
})
export class BusinessRuleFlow {
  readonly businessRule = input.required<BusinessRule>();

  protected readonly looking = linkedSignal(() => this.businessRule().status);
  protected readonly steps = computed(() => {
    const next = nextBusinessRuleStatuses(this.businessRule());
    return BUSINESS_RULE_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.businessRule().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextBusinessRuleStatuses({
      ...this.businessRule(),
      status: this.looking(),
    });
    return BUSINESS_RULE_STATUSES.filter(({ value }) => next.includes(value));
  });
}

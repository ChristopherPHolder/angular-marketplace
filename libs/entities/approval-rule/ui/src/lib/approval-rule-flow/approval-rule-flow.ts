import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  APPROVAL_RULE_STATUSES,
  ApprovalRule,
  nextApprovalRuleStatuses,
} from '@marketplace/entities/approval-rule/model';

/** Every status one approval rule can have, where it is now and what may come next. */
@Component({
  selector: 'entity-approval-rule-flow',
  imports: [TextPipe],
  templateUrl: './approval-rule-flow.html',
  styleUrl: './approval-rule-flow.scss',
})
export class ApprovalRuleFlow {
  readonly approvalRule = input.required<ApprovalRule>();

  protected readonly looking = linkedSignal(() => this.approvalRule().status);
  protected readonly steps = computed(() => {
    const next = nextApprovalRuleStatuses(this.approvalRule());
    return APPROVAL_RULE_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.approvalRule().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextApprovalRuleStatuses({
      ...this.approvalRule(),
      status: this.looking(),
    });
    return APPROVAL_RULE_STATUSES.filter(({ value }) => next.includes(value));
  });
}

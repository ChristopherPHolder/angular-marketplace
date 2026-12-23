import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  APPROVAL_RULE_STATUSES,
  ApprovalRule,
  approvalRuleOption,
} from '@marketplace/entities/approval-rule/model';

/** Where it stands, in a word and a color: draft, in force, paused. */
@Component({
  selector: 'entity-approval-rule-label',
  imports: [Badge, TextPipe],
  templateUrl: './approval-rule-label.html',
  styleUrl: './approval-rule-label.scss',
})
export class ApprovalRuleLabel {
  readonly approvalRule = input.required<ApprovalRule>();

  protected readonly status = computed(() =>
    approvalRuleOption(APPROVAL_RULE_STATUSES, this.approvalRule().status),
  );
}

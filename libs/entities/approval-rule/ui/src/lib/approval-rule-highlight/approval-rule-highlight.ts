import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';

import { ApprovalRule } from '@marketplace/entities/approval-rule/model';

/** What people look for in an approval rule. Every larger view has it in it. */
@Component({
  selector: 'entity-approval-rule-highlight',
  imports: [MoneyPipe],
  templateUrl: './approval-rule-highlight.html',
  styleUrl: './approval-rule-highlight.scss',
})
export class ApprovalRuleHighlight {
  readonly approvalRule = input.required<ApprovalRule>();
}

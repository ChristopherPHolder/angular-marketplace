import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';

import { ApprovalRule } from '@marketplace/entities/approval-rule/model';

/** What people look for in an approval rule. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-approval-rule-highlight',
  imports: [MoneyPipe],
  templateUrl: './approval-rule-highlight.html',
})
export class ApprovalRuleHighlight {
  readonly approvalRule = input.required<ApprovalRule>();
}

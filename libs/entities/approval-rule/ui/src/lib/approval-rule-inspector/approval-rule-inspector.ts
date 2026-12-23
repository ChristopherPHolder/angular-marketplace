import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { ApprovalRule } from '@marketplace/entities/approval-rule/model';

import { ApprovalRuleDetailPanel } from '../approval-rule-detail-panel/approval-rule-detail-panel';
import { ApprovalRulePrintSheet } from '../approval-rule-print-sheet/approval-rule-print-sheet';
import { ApprovalRuleQuickEdit } from '../approval-rule-quick-edit/approval-rule-quick-edit';
import { ApprovalRuleFlow } from '../approval-rule-flow/approval-rule-flow';

/** More ways to look at one approval rule. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-approval-rule-inspector',
  imports: [
    ApprovalRuleDetailPanel,
    ApprovalRuleFlow,
    ApprovalRulePrintSheet,
    ApprovalRuleQuickEdit,
    TextPipe,
  ],
  templateUrl: './approval-rule-inspector.html',
  styleUrl: './approval-rule-inspector.scss',
})
export class ApprovalRuleInspector {
  readonly approvalRule = input.required<ApprovalRule>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<ApprovalRule>>();

  protected readonly way = signal('');
}

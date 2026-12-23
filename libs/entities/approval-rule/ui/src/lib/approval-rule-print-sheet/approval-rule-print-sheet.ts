import { Component, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  APPROVAL_RULE_SUBJECT_OPTIONS,
  ApprovalRule,
} from '@marketplace/entities/approval-rule/model';

import { ApprovalRuleLabel } from '../approval-rule-label/approval-rule-label';
import { ApprovalRuleTitlePipe } from '../approval-rule-title-pipe';

/** One approval rule on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-approval-rule-print-sheet',
  imports: [
    ApprovalRuleLabel,
    ApprovalRuleTitlePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './approval-rule-print-sheet.html',
  styleUrl: './approval-rule-print-sheet.scss',
})
export class ApprovalRulePrintSheet {
  readonly approvalRule = input.required<ApprovalRule>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly APPROVAL_RULE_SUBJECT_OPTIONS =
    APPROVAL_RULE_SUBJECT_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}

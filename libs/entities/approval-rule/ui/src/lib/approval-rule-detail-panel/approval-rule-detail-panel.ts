import { Component, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  APPROVAL_RULE_SUBJECT_OPTIONS,
  ApprovalRule,
} from '@marketplace/entities/approval-rule/model';

import { ApprovalRuleTitlePipe } from '../approval-rule-title-pipe';

/** Everything about one approval rule beside a list, in groups that fold. */
@Component({
  selector: 'entity-approval-rule-detail-panel',
  imports: [ApprovalRuleTitlePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './approval-rule-detail-panel.html',
  styleUrl: './approval-rule-detail-panel.scss',
})
export class ApprovalRuleDetailPanel {
  readonly approvalRule = input.required<ApprovalRule>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly APPROVAL_RULE_SUBJECT_OPTIONS =
    APPROVAL_RULE_SUBJECT_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.approvalRule().id);
    this.copied.set(true);
  }
}

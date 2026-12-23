import { Component, computed, input } from '@angular/core';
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

/** All approval rules as one table for paper, with sums below. */
@Component({
  selector: 'entity-approval-rule-list-sheet',
  imports: [ApprovalRuleTitlePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './approval-rule-list-sheet.html',
  styleUrl: './approval-rule-list-sheet.scss',
})
export class ApprovalRuleListSheet {
  readonly approvalRules = input.required<readonly ApprovalRule[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.approvalRules();
    return {
      threshold: all.reduce(
        (total, one) => total + (one.threshold?.amount ?? 0),
        0,
      ),
      steps: all.reduce((total, one) => total + (one.steps ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () =>
      this.approvalRules().find((one) => one.threshold)?.threshold?.currency ??
      'EUR',
  );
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

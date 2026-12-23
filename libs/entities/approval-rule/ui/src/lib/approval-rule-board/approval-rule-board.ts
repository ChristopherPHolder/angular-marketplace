import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  APPROVAL_RULE_STATUSES,
  APPROVAL_RULE_SUBJECT_OPTIONS,
  ApprovalRule,
} from '@marketplace/entities/approval-rule/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ApprovalRuleTitlePipe } from '../approval-rule-title-pipe';

/** Approval rules in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-approval-rule-board',
  imports: [ApprovalRuleTitlePipe, MarketLink, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './approval-rule-board.html',
  styleUrl: './approval-rule-board.scss',
})
export class ApprovalRuleBoard {
  readonly approvalRules = input.required<readonly ApprovalRule[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    APPROVAL_RULE_STATUSES.map((status) => {
      const all = this.approvalRules().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce(
          (total, one) => total + (one.threshold?.amount ?? 0),
          0,
        ),
      };
    }),
  );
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
}

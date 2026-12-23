import { Component, computed, input, signal } from '@angular/core';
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

/** How many approval rules there are of each kind and what they add up to. */
@Component({
  selector: 'entity-approval-rule-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './approval-rule-breakdown.html',
  styleUrl: './approval-rule-breakdown.scss',
})
export class ApprovalRuleBreakdown {
  readonly approvalRules = input.required<readonly ApprovalRule[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'subject'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? APPROVAL_RULE_STATUSES : APPROVAL_RULE_SUBJECT_OPTIONS;
    const all = this.approvalRules();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce(
          (total, one) => total + (one.threshold?.amount ?? 0),
          0,
        ),
      };
    });
  });
  protected readonly currency = computed(
    () =>
      this.approvalRules().find((one) => one.threshold)?.threshold?.currency ??
      'EUR',
  );
}

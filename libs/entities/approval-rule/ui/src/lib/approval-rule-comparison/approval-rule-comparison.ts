import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  APPROVAL_RULE_SUBJECT_OPTIONS,
  ApprovalRule,
} from '@marketplace/entities/approval-rule/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ApprovalRuleTitlePipe } from '../approval-rule-title-pipe';

/** Up to four approval rules next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-approval-rule-comparison',
  imports: [ApprovalRuleTitlePipe, MarketLink, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './approval-rule-comparison.html',
  styleUrl: './approval-rule-comparison.scss',
})
export class ApprovalRuleComparison {
  readonly approvalRules = input.required<readonly ApprovalRule[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.approvalRules()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.approvalRules().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    threshold: [...this.compared()].sort(
      (a, b) => (b.threshold?.amount ?? 0) - (a.threshold?.amount ?? 0),
    )[0]?.id,
    steps: [...this.compared()].sort(
      (a, b) => (b.steps ?? 0) - (a.steps ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof ApprovalRule): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly APPROVAL_RULE_SUBJECT_OPTIONS =
    APPROVAL_RULE_SUBJECT_OPTIONS;
}

import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { ApprovalRule } from '@marketplace/entities/approval-rule/model';

/** The numbers of all approval rules together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-approval-rule-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './approval-rule-figures.html',
  styleUrl: './approval-rule-figures.scss',
})
export class ApprovalRuleFigures {
  readonly approvalRules = input.required<readonly ApprovalRule[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly threshold = computed(() =>
    this.figure(
      this.approvalRules().map((one) => one.threshold?.amount),
      this.approvalRules().find((one) => one.threshold)?.threshold?.currency,
    ),
  );
  protected readonly steps = computed(() =>
    this.figure(
      this.approvalRules().map((one) => one.steps),
      undefined,
    ),
  );

  private figure(
    values: readonly (number | undefined)[],
    currency: string | undefined,
  ) {
    const known = values
      .filter((value) => value !== undefined)
      .sort((a, b) => a - b);
    if (!known.length) return undefined;
    return {
      lowest: known[0],
      highest: known[known.length - 1],
      middle: known[Math.floor(known.length / 2)],
      sum: known.reduce((total, value) => total + value, 0),
      currency: currency ?? 'EUR',
    };
  }
}

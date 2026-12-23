import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { ApprovalRule } from '@marketplace/entities/approval-rule/model';

import { ApprovalRuleBoard } from '../approval-rule-board/approval-rule-board';
import { ApprovalRuleComparison } from '../approval-rule-comparison/approval-rule-comparison';
import { ApprovalRuleBreakdown } from '../approval-rule-breakdown/approval-rule-breakdown';
import { ApprovalRuleFigures } from '../approval-rule-figures/approval-rule-figures';
import { ApprovalRuleListSheet } from '../approval-rule-list-sheet/approval-rule-list-sheet';
import { ApprovalRuleBulk } from '../approval-rule-bulk/approval-rule-bulk';

/** The approval rules of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-approval-rule-ways',
  imports: [
    ApprovalRuleBoard,
    ApprovalRuleBreakdown,
    ApprovalRuleBulk,
    ApprovalRuleComparison,
    ApprovalRuleFigures,
    ApprovalRuleListSheet,
    TextPipe,
  ],
  templateUrl: './approval-rule-ways.html',
  styleUrl: './approval-rule-ways.scss',
})
export class ApprovalRuleWays {
  readonly approvalRules = input.required<readonly ApprovalRule[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: ApprovalRule['status'];
  }>();

  protected readonly way = signal('list');
}

import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  APPROVAL_RULE_SUBJECT_OPTIONS,
  ApprovalRule,
  approvalRuleOption,
} from '@marketplace/entities/approval-rule/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ApprovalRuleLabel } from '../approval-rule-label/approval-rule-label';
import { ApprovalRuleTitlePipe } from '../approval-rule-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-approval-rule-row',
  imports: [
    ApprovalRuleLabel,
    ApprovalRuleTitlePipe,
    Badge,
    CardLink,
    Icon,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './approval-rule-row.html',
  styleUrl: './approval-rule-row.scss',
})
export class ApprovalRuleRow {
  readonly approvalRule = input.required<ApprovalRule>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly subjectOption = computed(() =>
    approvalRuleOption(
      APPROVAL_RULE_SUBJECT_OPTIONS,
      this.approvalRule().subject,
    ),
  );
}

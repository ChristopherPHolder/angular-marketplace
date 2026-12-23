import { Component, input } from '@angular/core';

import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { ApprovalRule } from '@marketplace/entities/approval-rule/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ApprovalRuleHighlight } from '../approval-rule-highlight/approval-rule-highlight';
import { ApprovalRuleLabel } from '../approval-rule-label/approval-rule-label';
import { ApprovalRuleTitlePipe } from '../approval-rule-title-pipe';

/** Approval rule for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-approval-rule-card',
  imports: [
    ApprovalRuleHighlight,
    ApprovalRuleLabel,
    ApprovalRuleTitlePipe,
    Card,
    CardLink,
    Icon,
    MarketLink,
  ],
  templateUrl: './approval-rule-card.html',
  styleUrl: './approval-rule-card.scss',
})
export class ApprovalRuleCard {
  readonly approvalRule = input.required<ApprovalRule>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}

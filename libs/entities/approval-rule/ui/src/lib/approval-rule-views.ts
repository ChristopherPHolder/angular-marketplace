import { KindViews } from '@marketplace/core/kinds/util';
import {
  ApprovalRule,
  APPROVAL_RULE_KIND,
} from '@marketplace/entities/approval-rule/model';
import { ApprovalRuleHighlight } from './approval-rule-highlight/approval-rule-highlight';

/** What only approval rules have, for the views and pages that all kinds share. */
export const APPROVAL_RULE_VIEWS: KindViews<ApprovalRule> = {
  kind: APPROVAL_RULE_KIND,
  highlight: ApprovalRuleHighlight,
};

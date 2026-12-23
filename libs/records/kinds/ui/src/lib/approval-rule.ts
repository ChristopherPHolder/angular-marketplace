import {
  ApprovalRuleCard,
  ApprovalRuleHighlight,
  ApprovalRuleInspector,
  ApprovalRuleLabel,
  ApprovalRuleRow,
  ApprovalRuleWays,
} from '@marketplace/entities/approval-rule/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws approval rules. */
export const approvalRuleViews: RecordViews = {
  input: 'approvalRule',
  inputs: 'approvalRules',
  ways: ApprovalRuleWays,
  row: ApprovalRuleRow,
  card: ApprovalRuleCard,
  label: ApprovalRuleLabel,
  inspector: ApprovalRuleInspector,
  looks: [ApprovalRuleLabel, ApprovalRuleHighlight, ApprovalRuleCard],
};

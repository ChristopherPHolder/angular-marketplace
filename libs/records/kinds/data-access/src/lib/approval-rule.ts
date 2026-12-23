import {
  ApprovalRuleLoader,
  ApprovalRuleRepository,
} from '@marketplace/entities/approval-rule/data-access';
import {
  APPROVAL_RULE_STATUSES,
  APPROVAL_RULE_SUBJECT_OPTIONS,
  ApprovalRule,
  approvalRuleTitle,
} from '@marketplace/entities/approval-rule/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load approval rules, and what is worth knowing about each. */
export const approvalRuleData = recordData<ApprovalRule>({
  loader: ApprovalRuleLoader,
  repository: ApprovalRuleRepository,
  label: 'Approval rule',
  failed: 'We couldn’t load the approval rules',
  titleOf: approvalRuleTitle,
  sort: 'name',
  statuses: APPROVAL_RULE_STATUSES,
  choices: {
    status: APPROVAL_RULE_STATUSES,
    subject: APPROVAL_RULE_SUBJECT_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'threshold', label: 'From this amount', kind: 'money' },
    { name: 'subject', label: 'About', kind: 'choice' },
  ],
});

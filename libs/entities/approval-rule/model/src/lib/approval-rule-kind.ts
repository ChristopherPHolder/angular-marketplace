import { describeKind } from '@marketplace/core/kinds/util';

import type { ApprovalRule } from './approval-rule';
import {
  APPROVAL_RULE_STATUSES,
  APPROVAL_RULE_SUBJECT_OPTIONS,
} from './approval-rule-options';

/** Everything the shared views, pages, stores and sources know about approval rules. */
export const APPROVAL_RULE_KIND = describeKind<ApprovalRule>({
  name: 'approval-rule',
  plural: 'approval-rules',
  label: 'Approval rule',
  labelMany: 'Approval rules',
  icon: 'shield',
  title: 'name',
  sort: 'name',
  search: ['name', 'approverName', 'companyName'],
  statuses: APPROVAL_RULE_STATUSES,
  look: {
    subtitle: 'approverName',
    amount: 'threshold',
    facts: ['subject', 'threshold', 'steps'],
    highlighted: ['threshold', 'approverName'],
  },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'subject',
      label: 'About',
      kind: 'choice',
      options: APPROVAL_RULE_SUBJECT_OPTIONS,
    },
    { name: 'threshold', label: 'From this amount', kind: 'money' },
    {
      name: 'approverId',
      label: 'Approves',
      kind: 'reference',
      to: 'user',
      nameField: 'approverName',
      isOwner: true,
    },
    {
      name: 'backupId',
      label: 'Instead of them',
      kind: 'reference',
      optional: true,
      to: 'user',
      nameField: 'backupName',
      isOwner: true,
    },
    {
      name: 'companyId',
      label: 'Only for',
      kind: 'reference',
      optional: true,
      to: 'company',
      nameField: 'companyName',
    },
    { name: 'steps', label: 'Signatures needed', kind: 'number' },
  ],
});

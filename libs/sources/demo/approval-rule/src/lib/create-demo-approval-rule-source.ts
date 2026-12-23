import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { ApprovalRuleSource } from '@marketplace/entities/approval-rule/contract';
import {
  ApprovalRule,
  ApprovalRuleDraft,
  canApprovalRuleBecome,
  approvalRuleTitle,
  selectApprovalRules,
  approvalRuleProblem,
} from '@marketplace/entities/approval-rule/model';

import { ApprovalRuleRecord, makeApprovalRules } from './make-approval-rules';

/** Approval rules that live in memory. What people change stays until the server stops. */
export function createDemoApprovalRuleSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): ApprovalRuleSource {
  const demo = connection.market(market);

  const settle = (item: ApprovalRuleRecord): ApprovalRule => ({
    ...item,
    approverName: demo.nameOf('user', item.approverId),
    backupName: item.backupId ? demo.nameOf('user', item.backupId) : undefined,
    companyName: item.companyId
      ? demo.nameOf('company', item.companyId)
      : undefined,
  });
  const table = demo.table<ApprovalRule>(
    'approval-rule',
    approvalRuleTitle,
    (start, chance) => makeApprovalRules(start, chance).map(settle),
  );

  return demoSource<ApprovalRule, ApprovalRuleDraft, ApprovalRuleRecord>({
    label: 'approval rule',
    table,
    select: selectApprovalRules,
    begin: (draft, id) => ({ status: 'draft', ...draft, id }),
    settle,

    canBecome: canApprovalRuleBecome,
    problem: (after) => approvalRuleProblem(after),
  });
}

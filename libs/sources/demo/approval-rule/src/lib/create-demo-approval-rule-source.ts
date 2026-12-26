import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  APPROVAL_RULE_KIND,
  ApprovalRule,
  ApprovalRuleDraft,
  approvalRuleProblem,
} from '@marketplace/entities/approval-rule/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { ApprovalRuleRecord, makeApprovalRules } from './make-approval-rules';

/** Approval rules that live in memory. What people change stays until the server stops. */
export function createDemoApprovalRuleSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<ApprovalRule, ApprovalRuleDraft> {
  const demo = connection.market(market);

  const settle = (item: ApprovalRuleRecord): ApprovalRule => ({
    ...item,
    approverName: demo.nameOf('user', item.approverId),
    backupName: item.backupId ? demo.nameOf('user', item.backupId) : undefined,
    companyName: item.companyId
      ? demo.nameOf('company', item.companyId)
      : undefined,
  });
  const table = demo.tableOf(APPROVAL_RULE_KIND, makeApprovalRules, settle);

  return demoSource<ApprovalRule, ApprovalRuleDraft, ApprovalRuleRecord>({
    kind: APPROVAL_RULE_KIND,
    table,
    begin: (draft, id) => ({ status: 'draft', ...draft, id }),
    settle,
    problem: (after) => approvalRuleProblem(after),
  });
}

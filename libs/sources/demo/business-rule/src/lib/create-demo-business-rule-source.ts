import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  BUSINESS_RULE_KIND,
  BusinessRule,
  BusinessRuleDraft,
  businessRuleProblem,
} from '@marketplace/entities/business-rule/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { BusinessRuleRecord, makeBusinessRules } from './make-business-rules';

/** Rules that live in memory. What people change stays until the server stops. */
export function createDemoBusinessRuleSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<BusinessRule, BusinessRuleDraft> {
  const demo = connection.market(market);

  const settle = (item: BusinessRuleRecord): BusinessRule => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.tableOf(BUSINESS_RULE_KIND, makeBusinessRules, settle);

  return demoSource<BusinessRule, BusinessRuleDraft, BusinessRuleRecord>({
    kind: BUSINESS_RULE_KIND,
    table,
    begin: (draft, id) => ({ status: 'draft', matches: 0, ...draft, id }),
    settle,
    problem: (after) => businessRuleProblem(after),
  });
}

import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { BusinessRuleSource } from '@marketplace/entities/business-rule/contract';
import {
  BusinessRule,
  BusinessRuleDraft,
  canBusinessRuleBecome,
  businessRuleTitle,
  selectBusinessRules,
  businessRuleProblem,
} from '@marketplace/entities/business-rule/model';

import { BusinessRuleRecord, makeBusinessRules } from './make-business-rules';

/** Rules that live in memory. What people change stays until the server stops. */
export function createDemoBusinessRuleSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): BusinessRuleSource {
  const demo = connection.market(market);

  const settle = (item: BusinessRuleRecord): BusinessRule => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.table<BusinessRule>(
    'business-rule',
    businessRuleTitle,
    (start, chance) => makeBusinessRules(start, chance).map(settle),
  );

  return demoSource<BusinessRule, BusinessRuleDraft, BusinessRuleRecord>({
    label: 'rule',
    table,
    select: selectBusinessRules,
    begin: (draft, id) => ({ status: 'draft', matches: 0, ...draft, id }),
    settle,

    canBecome: canBusinessRuleBecome,
    problem: (after) => businessRuleProblem(after),
  });
}

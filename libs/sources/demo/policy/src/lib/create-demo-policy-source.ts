import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { PolicySource } from '@marketplace/entities/policy/contract';
import {
  Policy,
  PolicyDraft,
  canPolicyBecome,
  policyTitle,
  selectPolicies,
  policyProblem,
} from '@marketplace/entities/policy/model';

import { PolicyRecord, makePolicies } from './make-policies';

/** Policies that live in memory. What people change stays until the server stops. */
export function createDemoPolicySource(
  market: MarketConfiguration,
  connection: DemoConnection,
): PolicySource {
  const demo = connection.market(market);

  const settle = (item: PolicyRecord): Policy => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.table<Policy>('policy', policyTitle, (start, chance) =>
    makePolicies(start, chance).map(settle),
  );

  return demoSource<Policy, PolicyDraft, PolicyRecord>({
    label: 'policy',
    table,
    select: selectPolicies,
    begin: (draft, id) => ({ status: 'draft', version: 0, ...draft, id }),
    settle,

    canBecome: canPolicyBecome,
    problem: (after) => policyProblem(after),
  });
}

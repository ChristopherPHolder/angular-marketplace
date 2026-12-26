import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Policy,
  POLICY_KIND,
  PolicyDraft,
  policyProblem,
} from '@marketplace/entities/policy/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { PolicyRecord, makePolicies } from './make-policies';

/** Policies that live in memory. What people change stays until the server stops. */
export function createDemoPolicySource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Policy, PolicyDraft> {
  const demo = connection.market(market);

  const settle = (item: PolicyRecord): Policy => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.tableOf(POLICY_KIND, makePolicies, settle);

  return demoSource<Policy, PolicyDraft, PolicyRecord>({
    kind: POLICY_KIND,
    table,
    begin: (draft, id) => ({ status: 'draft', version: 0, ...draft, id }),
    settle,
    problem: (after) => policyProblem(after),
  });
}

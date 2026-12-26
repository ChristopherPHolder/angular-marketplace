import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Consignment,
  CONSIGNMENT_KIND,
  ConsignmentDraft,
  consignmentProblem,
} from '@marketplace/entities/consignment/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { ConsignmentRecord, makeConsignments } from './make-consignments';

/** Consignments that live in memory. What people change stays until the server stops. */
export function createDemoConsignmentSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Consignment, ConsignmentDraft> {
  const demo = connection.market(market);

  const settle = (item: ConsignmentRecord): Consignment => ({
    ...item,
    consignorName: demo.nameOf('user', item.consignorId),
  });
  const table = demo.tableOf(CONSIGNMENT_KIND, makeConsignments, settle);

  return demoSource<Consignment, ConsignmentDraft, ConsignmentRecord>({
    kind: CONSIGNMENT_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'offered',
      receivedAt: now,
      ...draft,
      id,
    }),
    settle,
    problem: (after) => consignmentProblem(after),
  });
}

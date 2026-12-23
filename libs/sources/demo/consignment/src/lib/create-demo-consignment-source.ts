import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { ConsignmentSource } from '@marketplace/entities/consignment/contract';
import {
  Consignment,
  ConsignmentDraft,
  canConsignmentBecome,
  consignmentTitle,
  selectConsignments,
  consignmentProblem,
} from '@marketplace/entities/consignment/model';

import { ConsignmentRecord, makeConsignments } from './make-consignments';

/** Consignments that live in memory. What people change stays until the server stops. */
export function createDemoConsignmentSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): ConsignmentSource {
  const demo = connection.market(market);

  const settle = (item: ConsignmentRecord): Consignment => ({
    ...item,
    consignorName: demo.nameOf('user', item.consignorId),
  });
  const table = demo.table<Consignment>(
    'consignment',
    consignmentTitle,
    (start, chance) => makeConsignments(start, chance).map(settle),
  );

  return demoSource<Consignment, ConsignmentDraft, ConsignmentRecord>({
    label: 'consignment',
    table,
    select: selectConsignments,
    begin: (draft, id) => ({
      status: 'offered',
      receivedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canConsignmentBecome,
    problem: (after) => consignmentProblem(after),
  });
}

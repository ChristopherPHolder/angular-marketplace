import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { RequisitionSource } from '@marketplace/entities/requisition/contract';
import {
  Requisition,
  RequisitionDraft,
  canRequisitionBecome,
  requisitionTitle,
  selectRequisitions,
  requisitionProblem,
} from '@marketplace/entities/requisition/model';

import { RequisitionRecord, makeRequisitions } from './make-requisitions';

/** Requisitions that live in memory. What people change stays until the server stops. */
export function createDemoRequisitionSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): RequisitionSource {
  const demo = connection.market(market);

  const settle = (item: RequisitionRecord): Requisition => ({
    ...item,
    requesterName: demo.nameOf('user', item.requesterId),
    companyName: demo.nameOf('company', item.companyId),
    listingName: item.listingId
      ? demo.nameOf('listing', item.listingId)
      : undefined,
    approverName: item.approverId
      ? demo.nameOf('user', item.approverId)
      : undefined,
    total: {
      ...item.unitPrice,
      amount: Math.round(item.quantity * item.unitPrice.amount * 100) / 100,
    },
  });
  const table = demo.table<Requisition>(
    'requisition',
    requisitionTitle,
    (start, chance) => makeRequisitions(start, chance).map(settle),
  );

  return demoSource<Requisition, RequisitionDraft, RequisitionRecord>({
    label: 'requisition',
    table,
    select: selectRequisitions,
    begin: (draft, id) => ({
      status: 'draft',
      createdAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canRequisitionBecome,
    problem: (after) => requisitionProblem(after),
  });
}

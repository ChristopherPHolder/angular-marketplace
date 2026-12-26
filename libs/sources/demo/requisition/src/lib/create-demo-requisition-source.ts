import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Requisition,
  REQUISITION_KIND,
  RequisitionDraft,
  requisitionProblem,
} from '@marketplace/entities/requisition/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { RequisitionRecord, makeRequisitions } from './make-requisitions';

/** Requisitions that live in memory. What people change stays until the server stops. */
export function createDemoRequisitionSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Requisition, RequisitionDraft> {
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
  const table = demo.tableOf(REQUISITION_KIND, makeRequisitions, settle);

  return demoSource<Requisition, RequisitionDraft, RequisitionRecord>({
    kind: REQUISITION_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'draft',
      createdAt: now,
      ...draft,
      id,
    }),
    settle,
    problem: (after) => requisitionProblem(after),
  });
}

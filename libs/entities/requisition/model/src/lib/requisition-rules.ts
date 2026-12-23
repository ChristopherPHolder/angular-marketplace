import type { Money } from '@marketplace/toolkit/money';
import type { Requisition } from './requisition';
import type { RequisitionStatus } from './requisition-options';

/** What to call one, in a list or a page title. */
export function requisitionTitle(requisition: Requisition): string {
  return requisition.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<RequisitionStatus, readonly RequisitionStatus[]>> =
  {
    draft: ['waiting', 'cancelled'],
    waiting: ['approved', 'rejected', 'draft', 'cancelled'],
    approved: ['ordered', 'cancelled'],
    rejected: ['draft'],
    ordered: [],
    cancelled: [],
  };

const OPEN: readonly RequisitionStatus[] = ['draft', 'waiting', 'approved'];

export function nextRequisitionStatuses({
  status,
}: Pick<Requisition, 'status'>): readonly RequisitionStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canRequisitionBecome(
  { status }: Pick<Requisition, 'status'>,
  next: RequisitionStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isRequisitionOpen({
  status,
}: Pick<Requisition, 'status'>): boolean {
  return OPEN.includes(status);
}

/** From here on somebody else has to agree. */
const APPROVAL_FROM = 500;

export function requisitionTotal({
  quantity,
  unitPrice,
}: Pick<Requisition, 'quantity' | 'unitPrice'>): Money {
  return {
    ...unitPrice,
    amount: Math.round(quantity * unitPrice.amount * 100) / 100,
  };
}

export function requisitionNeedsApproval(
  requisition: Pick<Requisition, 'quantity' | 'unitPrice'>,
): boolean {
  return requisitionTotal(requisition).amount >= APPROVAL_FROM;
}

/** Why it can't be like this. */
export function requisitionProblem(
  requisition: Requisition,
): string | undefined {
  const { status, quantity, unitPrice, requesterId, approverId, answer } =
    requisition;
  if (!Number.isInteger(quantity) || quantity < 1)
    return 'Order at least one of each';
  if (unitPrice.amount < 0) return 'A price can’t be below zero';
  if (approverId === requesterId) return 'Somebody else has to approve it';
  const isAgreed = status === 'approved' || status === 'ordered';
  if (isAgreed && requisitionNeedsApproval(requisition) && !approverId)
    return 'Somebody has to approve this first';
  if (status === 'rejected' && !answer?.trim()) return 'Say why not';
  return undefined;
}

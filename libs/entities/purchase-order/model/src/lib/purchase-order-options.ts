import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const PURCHASE_ORDER_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['waiting', 'cancelled'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'waiting',
    label: 'To approve',
    tone: 'warning',
    next: ['approved', 'draft', 'cancelled'],
    isOpen: true,
    step: 'Wait for an answer',
  },
  {
    value: 'approved',
    label: 'Approved',
    tone: 'primary',
    next: ['ordered', 'cancelled'],
    isOpen: true,
    step: 'Approve',
  },
  {
    value: 'ordered',
    label: 'Ordered',
    tone: 'primary',
    next: ['partly-received', 'received', 'cancelled'],
    isOpen: true,
    step: 'Mark as ordered',
  },
  {
    value: 'partly-received',
    label: 'Partly here',
    tone: 'warning',
    next: ['received'],
    isOpen: true,
    step: 'Partly received',
  },
  {
    value: 'received',
    label: 'Received',
    tone: 'success',
    next: [],
    step: 'Mark as received',
  },
  {
    value: 'cancelled',
    label: 'Cancelled',
    tone: 'neutral',
    next: [],
    step: 'Cancel',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type PurchaseOrderStatus = ChoiceIn<typeof PURCHASE_ORDER_STATUSES>;

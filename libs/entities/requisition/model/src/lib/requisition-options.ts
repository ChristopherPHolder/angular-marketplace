import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const REQUISITION_STATUSES = [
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
    next: ['approved', 'rejected', 'draft', 'cancelled'],
    isOpen: true,
    step: 'Wait for an answer',
  },
  {
    value: 'approved',
    label: 'Approved',
    tone: 'success',
    next: ['ordered', 'cancelled'],
    isOpen: true,
    step: 'Approve',
  },
  {
    value: 'rejected',
    label: 'Declined',
    tone: 'danger',
    next: ['draft'],
    step: 'Reject',
    isFinal: true,
  },
  {
    value: 'ordered',
    label: 'Ordered',
    tone: 'primary',
    next: [],
    step: 'Mark as ordered',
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

export type RequisitionStatus = ChoiceIn<typeof REQUISITION_STATUSES>;

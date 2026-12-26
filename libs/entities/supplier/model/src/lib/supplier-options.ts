import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const SUPPLIER_STATUSES = [
  {
    value: 'proposed',
    label: 'Proposed',
    tone: 'primary',
    next: ['approved', 'blocked'],
    isOpen: true,
  },
  {
    value: 'approved',
    label: 'Approved',
    tone: 'success',
    next: ['paused', 'blocked'],
    step: 'Approve',
  },
  {
    value: 'paused',
    label: 'Paused',
    tone: 'warning',
    next: ['approved', 'blocked'],
    isOpen: true,
    step: 'Pause',
  },
  {
    value: 'blocked',
    label: 'Blocked',
    tone: 'danger',
    next: ['proposed'],
    step: 'Block',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type SupplierStatus = ChoiceIn<typeof SUPPLIER_STATUSES>;

import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const INVOICE_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['open', 'cancelled'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'open',
    label: 'Open',
    tone: 'warning',
    next: ['paid', 'overdue', 'cancelled'],
    isOpen: true,
    step: 'Open again',
  },
  {
    value: 'overdue',
    label: 'Overdue',
    tone: 'danger',
    next: ['paid', 'cancelled'],
    isOpen: true,
    step: 'Mark as overdue',
  },
  {
    value: 'paid',
    label: 'Paid',
    tone: 'success',
    next: [],
    step: 'Mark as paid',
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

export type InvoiceStatus = ChoiceIn<typeof INVOICE_STATUSES>;

export const INVOICE_KIND_OPTIONS = [
  { value: 'purchase', label: 'Purchase', tone: 'neutral' },
  { value: 'fees', label: 'Fees', tone: 'neutral' },
  { value: 'subscription', label: 'Subscription', tone: 'neutral' },
  { value: 'credit-note', label: 'Credit note', tone: 'warning' },
] as const satisfies readonly KindChoice[];

export type InvoiceKind = ChoiceIn<typeof INVOICE_KIND_OPTIONS>;

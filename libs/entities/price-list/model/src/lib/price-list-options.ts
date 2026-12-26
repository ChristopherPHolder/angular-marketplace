import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const PRICE_LIST_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['active'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'active',
    label: 'In use',
    tone: 'success',
    next: ['expired', 'draft'],
    step: 'Make active',
  },
  {
    value: 'expired',
    label: 'Expired',
    tone: 'warning',
    next: ['draft'],
    step: 'Mark as expired',
  },
] as const satisfies readonly KindStatus[];

export type PriceListStatus = ChoiceIn<typeof PRICE_LIST_STATUSES>;

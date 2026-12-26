import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const SUPPLIER_PRICE_STATUSES = [
  {
    value: 'asked',
    label: 'Asked for',
    tone: 'neutral',
    next: ['offered', 'ended'],
    isOpen: true,
  },
  {
    value: 'offered',
    label: 'Offered',
    tone: 'primary',
    next: ['agreed', 'ended'],
    isOpen: true,
    step: 'Offer it',
  },
  {
    value: 'agreed',
    label: 'Agreed',
    tone: 'success',
    next: ['ended'],
    step: 'Agree',
  },
  {
    value: 'ended',
    label: 'No longer valid',
    tone: 'neutral',
    next: ['asked'],
    step: 'End it',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type SupplierPriceStatus = ChoiceIn<typeof SUPPLIER_PRICE_STATUSES>;

import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const STOCK_ITEM_STATUSES = [
  {
    value: 'available',
    label: 'Available',
    tone: 'success',
    next: ['checking', 'blocked'],
    step: 'Make available',
  },
  {
    value: 'checking',
    label: 'Being checked',
    tone: 'warning',
    next: ['available', 'blocked', 'written-off'],
    isOpen: true,
    step: 'Check it',
  },
  {
    value: 'blocked',
    label: 'Blocked',
    tone: 'danger',
    next: ['checking', 'available', 'written-off'],
    isOpen: true,
    step: 'Block',
    isFinal: true,
  },
  {
    value: 'written-off',
    label: 'Written off',
    tone: 'neutral',
    next: [],
    step: 'Write off',
  },
] as const satisfies readonly KindStatus[];

export type StockItemStatus = ChoiceIn<typeof STOCK_ITEM_STATUSES>;

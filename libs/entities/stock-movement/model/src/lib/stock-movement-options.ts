import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const STOCK_MOVEMENT_STATUSES = [
  {
    value: 'planned',
    label: 'Planned',
    tone: 'primary',
    next: ['done', 'cancelled'],
    isOpen: true,
    step: 'Plan it',
  },
  {
    value: 'done',
    label: 'Done',
    tone: 'success',
    next: [],
    step: 'Mark as done',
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

export type StockMovementStatus = ChoiceIn<typeof STOCK_MOVEMENT_STATUSES>;

export const STOCK_MOVEMENT_KIND_OPTIONS = [
  { value: 'received', label: 'Goods in', tone: 'success' },
  { value: 'sold', label: 'Sold', tone: 'primary' },
  { value: 'moved', label: 'Moved', tone: 'neutral' },
  { value: 'counted', label: 'Counted', tone: 'warning' },
  { value: 'returned', label: 'Returned', tone: 'neutral' },
  { value: 'written-off', label: 'Written off', tone: 'danger' },
] as const satisfies readonly KindChoice[];

export type StockMovementKind = ChoiceIn<typeof STOCK_MOVEMENT_KIND_OPTIONS>;

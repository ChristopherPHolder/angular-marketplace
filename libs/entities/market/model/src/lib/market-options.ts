import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const MARKET_STATUSES = [
  {
    value: 'draft',
    label: 'Not open yet',
    tone: 'neutral',
    next: ['live', 'closed'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'live',
    label: 'Open',
    tone: 'success',
    next: ['maintenance', 'closed'],
    isOpen: true,
    step: 'Put it online',
  },
  {
    value: 'maintenance',
    label: 'Maintenance',
    tone: 'warning',
    next: ['live', 'closed'],
    isOpen: true,
    step: 'Close for repairs',
  },
  {
    value: 'closed',
    label: 'Closed',
    tone: 'neutral',
    next: ['live'],
    step: 'Close',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type MarketStatus = ChoiceIn<typeof MARKET_STATUSES>;

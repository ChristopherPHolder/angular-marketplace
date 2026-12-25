import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const DELIVERY_AREA_STATUSES = [
  {
    value: 'active',
    label: 'Served',
    tone: 'success',
    next: ['paused'],
    step: 'Make active',
  },
  {
    value: 'paused',
    label: 'Paused',
    tone: 'warning',
    next: ['active'],
    isOpen: true,
    step: 'Pause',
  },
] as const satisfies readonly KindStatus[];

export type DeliveryAreaStatus = ChoiceIn<typeof DELIVERY_AREA_STATUSES>;

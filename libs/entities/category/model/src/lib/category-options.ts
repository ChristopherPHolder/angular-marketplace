import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const CATEGORY_STATUSES = [
  {
    value: 'visible',
    label: 'Visible',
    tone: 'success',
    next: ['hidden'],
    step: 'Show',
  },
  {
    value: 'hidden',
    label: 'Hidden',
    tone: 'neutral',
    next: ['visible'],
    step: 'Hide',
  },
] as const satisfies readonly KindStatus[];

export type CategoryStatus = ChoiceIn<typeof CATEGORY_STATUSES>;

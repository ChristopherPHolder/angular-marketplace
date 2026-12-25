import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const WEBHOOK_STATUSES = [
  {
    value: 'active',
    label: 'Active',
    tone: 'success',
    next: ['failing', 'paused'],
    step: 'Make active',
  },
  {
    value: 'failing',
    label: 'Doesn’t answer',
    tone: 'danger',
    next: ['active', 'paused'],
    isOpen: true,
  },
  {
    value: 'paused',
    label: 'Paused',
    tone: 'neutral',
    next: ['active'],
    step: 'Pause',
  },
] as const satisfies readonly KindStatus[];

export type WebhookStatus = ChoiceIn<typeof WEBHOOK_STATUSES>;

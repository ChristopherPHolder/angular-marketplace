import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const WEBHOOK_DELIVERY_STATUSES = [
  {
    value: 'waiting',
    label: 'Waiting',
    tone: 'primary',
    next: ['delivered', 'retrying', 'failed'],
    isOpen: true,
    step: 'Wait for an answer',
  },
  {
    value: 'retrying',
    label: 'Trying again',
    tone: 'warning',
    next: ['delivered', 'failed'],
    isOpen: true,
  },
  {
    value: 'delivered',
    label: 'Delivered',
    tone: 'success',
    next: ['waiting'],
    step: 'Mark as delivered',
  },
  {
    value: 'failed',
    label: 'Given up',
    tone: 'danger',
    next: ['waiting'],
    isOpen: true,
  },
] as const satisfies readonly KindStatus[];

export type WebhookDeliveryStatus = ChoiceIn<typeof WEBHOOK_DELIVERY_STATUSES>;

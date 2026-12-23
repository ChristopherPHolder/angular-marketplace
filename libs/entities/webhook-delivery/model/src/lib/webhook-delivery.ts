import type { WebhookDeliveryStatus } from './webhook-delivery-options';

export interface DeliveryAttempt {
  readonly at: string;
  readonly statusCode?: number;
  /** In milliseconds. */
  readonly milliseconds: number;
  readonly answer?: string;
}

/** One message, whichever source it comes from. */
export interface WebhookDelivery {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: WebhookDeliveryStatus;
  readonly webhookId: string;
  readonly webhookName: string;
  readonly topic: string;
  readonly body: Readonly<Record<string, unknown>>;
  readonly attempts: readonly DeliveryAttempt[];
  readonly nextAttemptAt?: string;
  readonly createdAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type WebhookDeliveryDraft = Omit<
  WebhookDelivery,
  'id' | 'webhookName' | 'attempts' | 'nextAttemptAt' | 'createdAt' | 'status'
> & {
  /** Without it, a new one starts as `waiting`. */
  readonly status?: WebhookDeliveryStatus;
};

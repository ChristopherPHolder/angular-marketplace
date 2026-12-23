import type { WebhookStatus } from './webhook-options';

/** One webhook, whichever source it comes from. */
export interface Webhook {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: WebhookStatus;
  readonly name: string;
  readonly address: string;
  readonly ownerId: string;
  readonly ownerName: string;
  readonly appId?: string;
  readonly appName?: string;
  readonly topics: readonly string[];
  readonly secretHint: string;
  readonly failuresInARow: number;
  /** From 0 to 100. */
  readonly successRate: number;
  readonly lastDeliveryAt?: string;
  readonly createdAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type WebhookDraft = Omit<
  Webhook,
  | 'id'
  | 'ownerName'
  | 'appName'
  | 'secretHint'
  | 'failuresInARow'
  | 'successRate'
  | 'lastDeliveryAt'
  | 'createdAt'
  | 'status'
> & {
  /** Without it, a new one starts as `active`. */
  readonly status?: WebhookStatus;
};

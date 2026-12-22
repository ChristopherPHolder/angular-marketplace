import type { DeliveryAttempt, WebhookDelivery } from './webhook-delivery';
import type { WebhookDeliveryStatus } from './webhook-delivery-options';

/** What to call one, in a list or a page title. */
export function webhookDeliveryTitle(webhookDelivery: WebhookDelivery): string {
  return `${webhookDelivery.webhookName}: ${webhookDelivery.topic}`;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<
  Record<WebhookDeliveryStatus, readonly WebhookDeliveryStatus[]>
> = {
  waiting: ['delivered', 'retrying', 'failed'],
  retrying: ['delivered', 'failed'],
  delivered: ['waiting'],
  failed: ['waiting'],
};

const OPEN: readonly WebhookDeliveryStatus[] = [
  'waiting',
  'retrying',
  'failed',
];

export function nextWebhookDeliveryStatuses({
  status,
}: Pick<WebhookDelivery, 'status'>): readonly WebhookDeliveryStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canWebhookDeliveryBecome(
  { status }: Pick<WebhookDelivery, 'status'>,
  next: WebhookDeliveryStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isWebhookDeliveryOpen({
  status,
}: Pick<WebhookDelivery, 'status'>): boolean {
  return OPEN.includes(status);
}

const WAITS = [1, 5, 30, 120, 720];
/** After that we give up, and somebody has to send it again. */
export const MOST_DELIVERY_ATTEMPTS = WAITS.length + 1;

/** Longer every time, so somebody who is in trouble isn't asked all the time. Nothing after the last one. */
export function minutesUntilNextAttempt(attempts: number): number | undefined {
  return WAITS[attempts - 1];
}

/** Whatever starts with a 2 is a yes. Another address isn't: we don't follow it. */
export function wasDelivered({
  statusCode = 0,
}: Pick<DeliveryAttempt, 'statusCode'>): boolean {
  return statusCode >= 200 && statusCode < 300;
}

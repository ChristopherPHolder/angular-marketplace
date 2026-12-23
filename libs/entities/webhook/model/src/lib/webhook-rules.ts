import type { Webhook } from './webhook';
import type { WebhookStatus } from './webhook-options';

/** What to call one, in a list or a page title. */
export function webhookTitle(webhook: Webhook): string {
  return webhook.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<WebhookStatus, readonly WebhookStatus[]>> = {
  active: ['failing', 'paused'],
  failing: ['active', 'paused'],
  paused: ['active'],
};

const OPEN: readonly WebhookStatus[] = ['failing'];

export function nextWebhookStatuses({
  status,
}: Pick<Webhook, 'status'>): readonly WebhookStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canWebhookBecome(
  { status }: Pick<Webhook, 'status'>,
  next: WebhookStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isWebhookOpen({ status }: Pick<Webhook, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Names and numbers that lead back into our own network. */
const INSIDE =
  /^(localhost|.*\.(local|localhost|internal)|0\..*|10\..*|127\..*|169\.254\..*|192\.168\..*|172\.(1[6-9]|2\d|3[01])\..*|100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\..*|\[.*\])$/i;

/**
 * Whether we would send something there: encrypted, and never to ourselves.
 * The server looks again at where the name really leads before it sends anything.
 */
export function isPublicAddress(address: string): boolean {
  if (!URL.canParse(address)) return false;
  const { protocol, hostname, username, password } = new URL(address);
  return (
    protocol === 'https:' &&
    !username &&
    !password &&
    hostname.includes('.') &&
    !INSIDE.test(hostname)
  );
}

/** Why it can't be like this. */
export function webhookProblem({
  address,
  topics,
}: Webhook): string | undefined {
  if (!isPublicAddress(address))
    return 'The address has to start with https:// and be reachable from outside';
  if (!topics.length) return 'Choose what it should hear about';
  return undefined;
}

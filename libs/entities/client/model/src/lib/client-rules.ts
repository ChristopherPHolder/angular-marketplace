import type { Client } from './client';
import type { ClientStatus } from './client-options';

/** What to call one, in a list or a page title. */
export function clientTitle(client: Client): string {
  return client.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<ClientStatus, readonly ClientStatus[]>> = {
  trial: ['active', 'ended'],
  active: ['paused', 'ended'],
  paused: ['active', 'ended'],
  ended: [],
};

const OPEN: readonly ClientStatus[] = ['trial', 'active', 'paused'];

export function nextClientStatuses({
  status,
}: Pick<Client, 'status'>): readonly ClientStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canClientBecome(
  { status }: Pick<Client, 'status'>,
  next: ClientStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isClientOpen({ status }: Pick<Client, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Negative when it is over. */
export function daysUntilRenewal(
  { renewsAt }: Client,
  now = new Date(),
): number {
  return Math.ceil((Date.parse(renewsAt) - now.getTime()) / 86_400_000);
}

/** Close to its limits, and there is something larger. */
export function needsLargerPackage({
  usage,
  package: current,
}: Client): boolean {
  return usage >= 90 && current !== 'enterprise';
}

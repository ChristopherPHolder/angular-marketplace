import type { Subscription } from './subscription';
import type { SubscriptionStatus } from './subscription-options';

/** What to call one, in a list or a page title. */
export function subscriptionTitle(subscription: Subscription): string {
  return `${subscription.planName}: ${subscription.userName}`;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<
  Record<SubscriptionStatus, readonly SubscriptionStatus[]>
> = {
  trial: ['active', 'cancelled'],
  active: ['paused', 'overdue', 'cancelled'],
  paused: ['active', 'cancelled'],
  overdue: ['active', 'cancelled'],
  cancelled: [],
};

const OPEN: readonly SubscriptionStatus[] = [
  'trial',
  'active',
  'paused',
  'overdue',
];

export function nextSubscriptionStatuses({
  status,
}: Pick<Subscription, 'status'>): readonly SubscriptionStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canSubscriptionBecome(
  { status }: Pick<Subscription, 'status'>,
  next: SubscriptionStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isSubscriptionOpen({
  status,
}: Pick<Subscription, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why it can't be like this. */
export function subscriptionProblem({
  quantity,
}: Pick<Subscription, 'quantity'>): string | undefined {
  return quantity < 1 ? 'Take at least one' : undefined;
}

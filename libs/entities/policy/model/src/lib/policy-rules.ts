import type { Policy } from './policy';
import type { PolicyStatus } from './policy-options';

/** What to call one, in a list or a page title. */
export function policyTitle(policy: Policy): string {
  return policy.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<PolicyStatus, readonly PolicyStatus[]>> = {
  draft: ['review'],
  review: ['published', 'draft'],
  published: ['retired'],
  retired: [],
};

const OPEN: readonly PolicyStatus[] = ['draft', 'review'];

export function nextPolicyStatuses({
  status,
}: Pick<Policy, 'status'>): readonly PolicyStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canPolicyBecome(
  { status }: Pick<Policy, 'status'>,
  next: PolicyStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isPolicyOpen({ status }: Pick<Policy, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why it can't be like this. */
export function policyProblem({
  summary,
}: Pick<Policy, 'summary'>): string | undefined {
  return !summary.trim() ? 'Say in short what it is about' : undefined;
}

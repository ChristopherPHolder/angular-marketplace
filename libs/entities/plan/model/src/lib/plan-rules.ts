import type { Plan } from './plan';
import type { PlanStatus } from './plan-options';

/** What to call one, in a list or a page title. */
export function planTitle(chosenPlan: Plan): string {
  return chosenPlan.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<PlanStatus, readonly PlanStatus[]>> = {
  draft: ['offered', 'retired'],
  offered: ['retired'],
  retired: [],
};

const OPEN: readonly PlanStatus[] = ['draft'];

export function nextPlanStatuses({
  status,
}: Pick<Plan, 'status'>): readonly PlanStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canPlanBecome(
  { status }: Pick<Plan, 'status'>,
  next: PlanStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isPlanOpen({ status }: Pick<Plan, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why it can't be like this. */
export function planProblem({
  status,
  features,
}: Pick<Plan, 'status' | 'features'>): string | undefined {
  return status === 'offered' && !features.length
    ? 'Say what is in it'
    : undefined;
}

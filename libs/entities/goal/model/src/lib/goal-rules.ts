import type { Goal } from './goal';
import type { GoalStatus } from './goal-options';

/** What to call one, in a list or a page title. */
export function goalTitle(goal: Goal): string {
  return goal.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<GoalStatus, readonly GoalStatus[]>> = {
  'on-track': ['at-risk', 'reached', 'dropped'],
  'at-risk': ['on-track', 'reached', 'dropped'],
  reached: [],
  dropped: [],
};

const OPEN: readonly GoalStatus[] = ['on-track', 'at-risk'];

export function nextGoalStatuses({
  status,
}: Pick<Goal, 'status'>): readonly GoalStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canGoalBecome(
  { status }: Pick<Goal, 'status'>,
  next: GoalStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isGoalOpen({ status }: Pick<Goal, 'status'>): boolean {
  return OPEN.includes(status);
}

/** From 0 to 100. */
export function goalProgress({
  current,
  target,
}: Pick<Goal, 'current' | 'target'>): number {
  return target > 0 ? Math.min(100, Math.round((current / target) * 100)) : 0;
}
/** Why it can't be like this. */
export function goalProblem({
  target,
}: Pick<Goal, 'target'>): string | undefined {
  return target <= 0 ? 'Say what to reach' : undefined;
}

import {
  GoalLoader,
  GoalRepository,
} from '@marketplace/entities/goal/data-access';
import {
  GOAL_STATUSES,
  Goal,
  goalTitle,
} from '@marketplace/entities/goal/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load goals, and what is worth knowing about each. */
export const goalData = recordData<Goal>({
  loader: GoalLoader,
  repository: GoalRepository,
  label: 'Goal',
  failed: 'We couldn’t load the goals',
  titleOf: goalTitle,
  sort: 'dueAt',
  statuses: GOAL_STATUSES,
  choices: { status: GOAL_STATUSES },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'dueAt', label: 'Until', kind: 'date' },
    { name: 'target', label: 'Target', kind: 'number' },
  ],
});

import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const GOAL_STATUSES = [
  {
    value: 'on-track',
    label: 'On track',
    tone: 'success',
    next: ['at-risk', 'reached', 'dropped'],
    isOpen: true,
  },
  {
    value: 'at-risk',
    label: 'At risk',
    tone: 'warning',
    next: ['on-track', 'reached', 'dropped'],
    isOpen: true,
    step: 'Mark as at risk',
  },
  {
    value: 'reached',
    label: 'Reached',
    tone: 'primary',
    next: [],
    step: 'Mark as reached',
  },
  {
    value: 'dropped',
    label: 'Dropped',
    tone: 'neutral',
    next: [],
    step: 'Give it up',
  },
] as const satisfies readonly KindStatus[];

export type GoalStatus = ChoiceIn<typeof GOAL_STATUSES>;

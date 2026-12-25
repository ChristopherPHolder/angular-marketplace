import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const ROUTE_STATUSES = [
  {
    value: 'planned',
    label: 'Planned',
    tone: 'neutral',
    next: ['driving', 'cancelled'],
    isOpen: true,
    step: 'Plan it',
  },
  {
    value: 'driving',
    label: 'Under way',
    tone: 'primary',
    next: ['finished', 'cancelled'],
    isOpen: true,
    step: 'Start the round',
  },
  {
    value: 'finished',
    label: 'Finished',
    tone: 'success',
    next: [],
    step: 'Finish',
  },
  {
    value: 'cancelled',
    label: 'Cancelled',
    tone: 'neutral',
    next: [],
    step: 'Cancel',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type RouteStatus = ChoiceIn<typeof ROUTE_STATUSES>;

export const ROUTE_STOP_TASK_OPTIONS = [
  { value: 'deliver', label: 'Deliver', tone: 'primary' },
  { value: 'collect', label: 'Collect', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type RouteStopTask = ChoiceIn<typeof ROUTE_STOP_TASK_OPTIONS>;

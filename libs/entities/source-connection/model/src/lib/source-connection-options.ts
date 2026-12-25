import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const SOURCE_CONNECTION_STATUSES = [
  {
    value: 'setup',
    label: 'Being set up',
    tone: 'neutral',
    next: ['connected', 'off'],
    isOpen: true,
  },
  {
    value: 'connected',
    label: 'Connected',
    tone: 'success',
    next: ['failing', 'off'],
    step: 'Connect',
  },
  {
    value: 'failing',
    label: 'Has problems',
    tone: 'danger',
    next: ['connected', 'off'],
    isOpen: true,
  },
  {
    value: 'off',
    label: 'Switched off',
    tone: 'neutral',
    next: ['connected'],
    step: 'Switch off',
  },
] as const satisfies readonly KindStatus[];

export type SourceConnectionStatus = ChoiceIn<
  typeof SOURCE_CONNECTION_STATUSES
>;

export const SOURCE_CONNECTION_SCHEDULE_OPTIONS = [
  { value: 'live', label: 'Live', tone: 'success' },
  { value: 'hourly', label: 'Every hour', tone: 'neutral' },
  { value: 'nightly', label: 'Every night', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type SourceConnectionSchedule = ChoiceIn<
  typeof SOURCE_CONNECTION_SCHEDULE_OPTIONS
>;

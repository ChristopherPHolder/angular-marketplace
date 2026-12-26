import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const TRAINING_STATUSES = [
  {
    value: 'open',
    label: 'To do',
    tone: 'warning',
    next: ['booked', 'passed'],
    isOpen: true,
    step: 'Open again',
  },
  {
    value: 'booked',
    label: 'Booked',
    tone: 'primary',
    next: ['passed', 'open'],
    isOpen: true,
    step: 'Book it',
  },
  {
    value: 'passed',
    label: 'Passed',
    tone: 'success',
    next: ['open'],
    step: 'Mark as passed',
  },
] as const satisfies readonly KindStatus[];

export type TrainingStatus = ChoiceIn<typeof TRAINING_STATUSES>;

export const TRAINING_TOPIC_OPTIONS = [
  { value: 'safety', label: 'Safety', tone: 'warning' },
  { value: 'sales', label: 'Sales', tone: 'primary' },
  { value: 'driving', label: 'Driving', tone: 'neutral' },
  { value: 'law', label: 'Rules and law', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type TrainingTopic = ChoiceIn<typeof TRAINING_TOPIC_OPTIONS>;

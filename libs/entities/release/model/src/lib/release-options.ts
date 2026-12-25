import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const RELEASE_STATUSES = [
  {
    value: 'planned',
    label: 'Planned',
    tone: 'neutral',
    next: ['rolling', 'cancelled'],
    isOpen: true,
    step: 'Plan it',
  },
  {
    value: 'rolling',
    label: 'Rolling out',
    tone: 'primary',
    next: ['live', 'rolled-back'],
    isOpen: true,
  },
  {
    value: 'live',
    label: 'Live',
    tone: 'success',
    next: ['rolled-back'],
    step: 'Put it online',
  },
  {
    value: 'rolled-back',
    label: 'Taken back',
    tone: 'danger',
    next: ['planned'],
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

export type ReleaseStatus = ChoiceIn<typeof RELEASE_STATUSES>;

export const RELEASE_KIND_OPTIONS = [
  { value: 'app', label: 'Application', tone: 'primary' },
  { value: 'rules', label: 'Rules', tone: 'warning' },
  { value: 'content', label: 'Content', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type ReleaseKind = ChoiceIn<typeof RELEASE_KIND_OPTIONS>;

import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const CLIENT_STATUSES = [
  {
    value: 'trial',
    label: 'Trial',
    tone: 'primary',
    next: ['active', 'ended'],
    isOpen: true,
  },
  {
    value: 'active',
    label: 'Active',
    tone: 'success',
    next: ['paused', 'ended'],
    isOpen: true,
    step: 'Make active',
  },
  {
    value: 'paused',
    label: 'Paused',
    tone: 'warning',
    next: ['active', 'ended'],
    isOpen: true,
    step: 'Pause',
  },
  {
    value: 'ended',
    label: 'Ended',
    tone: 'neutral',
    next: [],
    step: 'End it',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type ClientStatus = ChoiceIn<typeof CLIENT_STATUSES>;

export const CLIENT_PACKAGE_OPTIONS = [
  { value: 'starter', label: 'Starter', tone: 'neutral' },
  { value: 'growth', label: 'Growth', tone: 'primary' },
  { value: 'enterprise', label: 'Enterprise', tone: 'success' },
] as const satisfies readonly KindChoice[];

export type ClientPackage = ChoiceIn<typeof CLIENT_PACKAGE_OPTIONS>;

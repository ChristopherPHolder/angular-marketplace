import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const INSTALLED_APP_STATUSES = [
  {
    value: 'active',
    label: 'Active',
    tone: 'success',
    next: ['paused', 'asks', 'removed'],
    step: 'Make active',
  },
  {
    value: 'asks',
    label: 'Asks for more',
    tone: 'warning',
    next: ['active', 'paused', 'removed'],
    isOpen: true,
  },
  {
    value: 'paused',
    label: 'Paused',
    tone: 'neutral',
    next: ['active', 'removed'],
    step: 'Pause',
  },
  { value: 'removed', label: 'Removed', tone: 'neutral', next: [] },
] as const satisfies readonly KindStatus[];

export type InstalledAppStatus = ChoiceIn<typeof INSTALLED_APP_STATUSES>;

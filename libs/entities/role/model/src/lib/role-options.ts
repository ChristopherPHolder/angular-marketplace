import type { ChoiceIn, KindStatus } from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const ROLE_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['active'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'active',
    label: 'In use',
    tone: 'success',
    next: ['retired'],
    step: 'Make active',
  },
  {
    value: 'retired',
    label: 'Retired',
    tone: 'neutral',
    next: ['active'],
    step: 'Retire',
  },
] as const satisfies readonly KindStatus[];

export type RoleStatus = ChoiceIn<typeof ROLE_STATUSES>;

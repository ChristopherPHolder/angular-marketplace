import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const USER_STATUSES = [
  {
    value: 'active',
    label: 'Active',
    tone: 'success',
    next: ['blocked', 'closed'],
    isOpen: true,
    step: 'Make active',
  },
  {
    value: 'invited',
    label: 'Invited',
    tone: 'neutral',
    next: ['active', 'closed'],
    isOpen: true,
    step: 'Invite again',
  },
  {
    value: 'guest',
    label: 'Guest',
    tone: 'neutral',
    next: ['closed'],
    step: 'Make a guest',
  },
  {
    value: 'blocked',
    label: 'Blocked',
    tone: 'danger',
    next: ['active', 'closed'],
    isOpen: true,
    step: 'Block',
    isFinal: true,
  },
  {
    value: 'closed',
    label: 'Closed',
    tone: 'neutral',
    next: [],
    step: 'Close',
    isFinal: true,
  },
] as const satisfies readonly KindStatus[];

export type UserStatus = ChoiceIn<typeof USER_STATUSES>;

export const USER_ROLE_OPTIONS = [
  { value: 'member', label: 'Member', tone: 'neutral' },
  { value: 'seller', label: 'Seller', tone: 'primary' },
  { value: 'staff', label: 'Staff', tone: 'warning' },
] as const satisfies readonly KindChoice[];

export type UserRole = ChoiceIn<typeof USER_ROLE_OPTIONS>;

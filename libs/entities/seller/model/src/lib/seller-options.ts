import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const SELLER_STATUSES = [
  {
    value: 'pending',
    label: 'Waiting for approval',
    tone: 'warning',
    next: ['active', 'blocked'],
    isOpen: true,
  },
  {
    value: 'active',
    label: 'Active',
    tone: 'success',
    next: ['away', 'blocked', 'closed'],
    isOpen: true,
    step: 'Make active',
  },
  {
    value: 'away',
    label: 'Away',
    tone: 'neutral',
    next: ['active', 'closed'],
    isOpen: true,
    step: 'Close for a while',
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

export type SellerStatus = ChoiceIn<typeof SELLER_STATUSES>;

export const SELLER_KIND_OPTIONS = [
  { value: 'private', label: 'Private', tone: 'neutral' },
  { value: 'professional', label: 'Professional', tone: 'primary' },
] as const satisfies readonly KindChoice[];

export type SellerKind = ChoiceIn<typeof SELLER_KIND_OPTIONS>;

import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const REWARD_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['offered'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'offered',
    label: 'On offer',
    tone: 'success',
    next: ['paused', 'gone'],
    step: 'Offer it',
  },
  {
    value: 'paused',
    label: 'Paused',
    tone: 'warning',
    next: ['offered', 'gone'],
    isOpen: true,
    step: 'Pause',
  },
  { value: 'gone', label: 'Gone', tone: 'neutral', next: [] },
] as const satisfies readonly KindStatus[];

export type RewardStatus = ChoiceIn<typeof REWARD_STATUSES>;

export const REWARD_KIND_OPTIONS = [
  { value: 'voucher', label: 'Voucher', tone: 'primary' },
  { value: 'service', label: 'Service', tone: 'neutral' },
  { value: 'goods', label: 'Goods', tone: 'success' },
] as const satisfies readonly KindChoice[];

export type RewardKind = ChoiceIn<typeof REWARD_KIND_OPTIONS>;

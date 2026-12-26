import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const PROMOTION_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['planned', 'active'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'planned',
    label: 'Planned',
    tone: 'primary',
    next: ['active', 'ended'],
    isOpen: true,
    step: 'Plan it',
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

export type PromotionStatus = ChoiceIn<typeof PROMOTION_STATUSES>;

export const PROMOTION_KIND_OPTIONS = [
  { value: 'percentage', label: 'Percentage off', tone: 'primary' },
  { value: 'amount', label: 'Amount off', tone: 'neutral' },
  { value: 'free-delivery', label: 'Free delivery', tone: 'success' },
  { value: 'bundle', label: 'Bundle', tone: 'neutral' },
  { value: 'reward', label: 'Reward', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type PromotionKind = ChoiceIn<typeof PROMOTION_KIND_OPTIONS>;

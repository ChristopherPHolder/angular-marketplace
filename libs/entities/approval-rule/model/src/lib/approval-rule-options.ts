import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const APPROVAL_RULE_STATUSES = [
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
    label: 'In force',
    tone: 'success',
    next: ['paused'],
    step: 'Make active',
  },
  {
    value: 'paused',
    label: 'Paused',
    tone: 'warning',
    next: ['active'],
    isOpen: true,
    step: 'Pause',
  },
] as const satisfies readonly KindStatus[];

export type ApprovalRuleStatus = ChoiceIn<typeof APPROVAL_RULE_STATUSES>;

export const APPROVAL_RULE_SUBJECT_OPTIONS = [
  { value: 'order', label: 'Orders', tone: 'primary' },
  { value: 'purchase', label: 'Purchases', tone: 'neutral' },
  { value: 'discount', label: 'Discounts', tone: 'warning' },
  { value: 'payment', label: 'Payments', tone: 'success' },
] as const satisfies readonly KindChoice[];

export type ApprovalRuleSubject = ChoiceIn<
  typeof APPROVAL_RULE_SUBJECT_OPTIONS
>;

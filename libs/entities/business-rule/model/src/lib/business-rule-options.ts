import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const BUSINESS_RULE_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['testing', 'off'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'testing',
    label: 'Being tried',
    tone: 'warning',
    next: ['live', 'draft', 'off'],
    isOpen: true,
    step: 'Try it out',
  },
  {
    value: 'live',
    label: 'Live',
    tone: 'success',
    next: ['off'],
    step: 'Put it online',
  },
  {
    value: 'off',
    label: 'Switched off',
    tone: 'neutral',
    next: ['testing'],
    step: 'Switch off',
  },
] as const satisfies readonly KindStatus[];

export type BusinessRuleStatus = ChoiceIn<typeof BUSINESS_RULE_STATUSES>;

export const BUSINESS_RULE_AREA_OPTIONS = [
  { value: 'pricing', label: 'Pricing', tone: 'primary' },
  { value: 'delivery', label: 'Delivery', tone: 'neutral' },
  { value: 'trust', label: 'Trust', tone: 'warning' },
  { value: 'rewards', label: 'Rewards', tone: 'success' },
] as const satisfies readonly KindChoice[];

export type BusinessRuleArea = ChoiceIn<typeof BUSINESS_RULE_AREA_OPTIONS>;

import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const APP_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['review'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'review',
    label: 'In review',
    tone: 'warning',
    next: ['live', 'rejected', 'draft'],
    isOpen: true,
    step: 'Send for review',
  },
  {
    value: 'live',
    label: 'In the store',
    tone: 'success',
    next: ['paused'],
    step: 'Put it online',
  },
  {
    value: 'rejected',
    label: 'Sent back',
    tone: 'danger',
    next: ['review', 'draft'],
    isOpen: true,
    step: 'Reject',
    isFinal: true,
  },
  {
    value: 'paused',
    label: 'Taken out',
    tone: 'neutral',
    next: ['live'],
    step: 'Pause',
  },
] as const satisfies readonly KindStatus[];

export type AppStatus = ChoiceIn<typeof APP_STATUSES>;

export const APP_CATEGORY_OPTIONS = [
  { value: 'shipping', label: 'Shipping', tone: 'neutral' },
  { value: 'accounting', label: 'Accounting', tone: 'neutral' },
  { value: 'marketing', label: 'Marketing', tone: 'neutral' },
  { value: 'support', label: 'Support', tone: 'neutral' },
  { value: 'stock', label: 'Stock', tone: 'neutral' },
  { value: 'design', label: 'Design', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type AppCategory = ChoiceIn<typeof APP_CATEGORY_OPTIONS>;

export const APP_PRICING_OPTIONS = [
  { value: 'free', label: 'Free', tone: 'success' },
  { value: 'monthly', label: 'Every month', tone: 'neutral' },
  { value: 'usage', label: 'By use', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type AppPricing = ChoiceIn<typeof APP_PRICING_OPTIONS>;

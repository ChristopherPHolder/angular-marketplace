import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const POLICY_STATUSES = [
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
    next: ['published', 'draft'],
    isOpen: true,
    step: 'Send for review',
  },
  {
    value: 'published',
    label: 'Published',
    tone: 'success',
    next: ['retired'],
    step: 'Publish',
  },
  {
    value: 'retired',
    label: 'Retired',
    tone: 'neutral',
    next: [],
    step: 'Retire',
  },
] as const satisfies readonly KindStatus[];

export type PolicyStatus = ChoiceIn<typeof POLICY_STATUSES>;

export const POLICY_AREA_OPTIONS = [
  { value: 'selling', label: 'Selling', tone: 'primary' },
  { value: 'buying', label: 'Buying', tone: 'neutral' },
  { value: 'security', label: 'Security', tone: 'warning' },
  { value: 'people', label: 'People', tone: 'success' },
] as const satisfies readonly KindChoice[];

export type PolicyArea = ChoiceIn<typeof POLICY_AREA_OPTIONS>;

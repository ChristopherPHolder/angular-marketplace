import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const COMPANY_STATUSES = [
  {
    value: 'prospect',
    label: 'Nothing agreed yet',
    tone: 'primary',
    next: ['active', 'ended'],
    isOpen: true,
  },
  {
    value: 'active',
    label: 'Active',
    tone: 'success',
    next: ['paused', 'ended'],
    step: 'Make active',
  },
  {
    value: 'paused',
    label: 'Quiet for now',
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

export type CompanyStatus = ChoiceIn<typeof COMPANY_STATUSES>;

export const COMPANY_INDUSTRY_OPTIONS = [
  { value: 'health', label: 'Health', tone: 'neutral' },
  { value: 'education', label: 'Education', tone: 'neutral' },
  { value: 'hospitality', label: 'Hotels and food', tone: 'neutral' },
  { value: 'building', label: 'Building', tone: 'neutral' },
  { value: 'retail', label: 'Retail', tone: 'neutral' },
  { value: 'office', label: 'Office', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type CompanyIndustry = ChoiceIn<typeof COMPANY_INDUSTRY_OPTIONS>;

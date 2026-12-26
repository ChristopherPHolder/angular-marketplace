import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const MARKETING_CAMPAIGN_STATUSES = [
  {
    value: 'draft',
    label: 'Draft',
    tone: 'neutral',
    next: ['scheduled'],
    isOpen: true,
    step: 'Back to draft',
  },
  {
    value: 'scheduled',
    label: 'Planned',
    tone: 'primary',
    next: ['running', 'draft'],
    isOpen: true,
    step: 'Schedule again',
  },
  {
    value: 'running',
    label: 'Running',
    tone: 'success',
    next: ['paused', 'done'],
    isOpen: true,
    step: 'Start',
  },
  {
    value: 'paused',
    label: 'Paused',
    tone: 'warning',
    next: ['running', 'done'],
    isOpen: true,
    step: 'Pause',
  },
  {
    value: 'done',
    label: 'Done',
    tone: 'neutral',
    next: [],
    step: 'Mark as done',
  },
] as const satisfies readonly KindStatus[];

export type MarketingCampaignStatus = ChoiceIn<
  typeof MARKETING_CAMPAIGN_STATUSES
>;

export const MARKETING_CAMPAIGN_CHANNEL_OPTIONS = [
  { value: 'email', label: 'Email', tone: 'primary' },
  { value: 'push', label: 'Push message', tone: 'neutral' },
  { value: 'social', label: 'Social', tone: 'warning' },
  { value: 'onsite', label: 'On the site', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type MarketingCampaignChannel = ChoiceIn<
  typeof MARKETING_CAMPAIGN_CHANNEL_OPTIONS
>;

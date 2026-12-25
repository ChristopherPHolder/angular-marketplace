import type {
  ChoiceIn,
  KindChoice,
  KindStatus,
} from '@marketplace/core/kinds/util';

/** In the order things usually go. */
export const CAMPAIGN_STATUSES = [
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
    next: ['running', 'rejected'],
    isOpen: true,
    step: 'Send for review',
  },
  {
    value: 'running',
    label: 'Running',
    tone: 'success',
    next: ['paused', 'ended'],
    isOpen: true,
    step: 'Start',
  },
  {
    value: 'paused',
    label: 'Paused',
    tone: 'warning',
    next: ['running', 'ended'],
    isOpen: true,
    step: 'Pause',
  },
  {
    value: 'rejected',
    label: 'Rejected',
    tone: 'danger',
    next: ['draft'],
    isOpen: true,
    step: 'Reject',
    isFinal: true,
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

export type CampaignStatus = ChoiceIn<typeof CAMPAIGN_STATUSES>;

export const CAMPAIGN_GOAL_OPTIONS = [
  { value: 'views', label: 'More views', tone: 'neutral' },
  { value: 'sales', label: 'More sales', tone: 'success' },
  { value: 'messages', label: 'More messages', tone: 'neutral' },
  { value: 'awareness', label: 'Be known', tone: 'primary' },
] as const satisfies readonly KindChoice[];

export type CampaignGoal = ChoiceIn<typeof CAMPAIGN_GOAL_OPTIONS>;

export const CAMPAIGN_PLACEMENT_OPTIONS = [
  { value: 'search-results', label: 'In search results', tone: 'neutral' },
  { value: 'home', label: 'On the home page', tone: 'neutral' },
  { value: 'listing-page', label: 'Next to a listing', tone: 'neutral' },
  { value: 'email', label: 'In emails', tone: 'neutral' },
] as const satisfies readonly KindChoice[];

export type CampaignPlacement = ChoiceIn<typeof CAMPAIGN_PLACEMENT_OPTIONS>;

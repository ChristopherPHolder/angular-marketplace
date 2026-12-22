/** One of a few answers. The label is in English, for the `text` pipe. */
export interface CampaignOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type CampaignStatus =
  | 'draft'
  | 'review'
  | 'running'
  | 'paused'
  | 'rejected'
  | 'ended';

/** In the order things usually go. */
export const CAMPAIGN_STATUSES: readonly CampaignOption<CampaignStatus>[] = [
  { value: 'draft', label: 'Draft', tone: 'neutral' },
  { value: 'review', label: 'In review', tone: 'warning' },
  { value: 'running', label: 'Running', tone: 'success' },
  { value: 'paused', label: 'Paused', tone: 'warning' },
  { value: 'rejected', label: 'Rejected', tone: 'danger' },
  { value: 'ended', label: 'Ended', tone: 'neutral' },
];

export type CampaignGoal = 'views' | 'sales' | 'messages' | 'awareness';

export const CAMPAIGN_GOAL_OPTIONS: readonly CampaignOption<CampaignGoal>[] = [
  { value: 'views', label: 'More views', tone: 'neutral' },
  { value: 'sales', label: 'More sales', tone: 'success' },
  { value: 'messages', label: 'More messages', tone: 'neutral' },
  { value: 'awareness', label: 'Be known', tone: 'primary' },
];

export type CampaignPlacement =
  | 'search-results'
  | 'home'
  | 'listing-page'
  | 'email';

export const CAMPAIGN_PLACEMENT_OPTIONS: readonly CampaignOption<CampaignPlacement>[] =
  [
    { value: 'search-results', label: 'In search results', tone: 'neutral' },
    { value: 'home', label: 'On the home page', tone: 'neutral' },
    { value: 'listing-page', label: 'Next to a listing', tone: 'neutral' },
    { value: 'email', label: 'In emails', tone: 'neutral' },
  ];

/** How to show an answer: `campaignOption(CAMPAIGN_STATUSES, campaign.status)`. */
export function campaignOption<Value extends string>(
  options: readonly CampaignOption<Value>[],
  value: Value,
): CampaignOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}

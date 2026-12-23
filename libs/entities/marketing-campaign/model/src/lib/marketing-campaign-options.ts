/** One of a few answers. The label is in English, for the `text` pipe. */
export interface MarketingCampaignOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type MarketingCampaignStatus =
  | 'draft'
  | 'scheduled'
  | 'running'
  | 'paused'
  | 'done';

/** In the order things usually go. */
export const MARKETING_CAMPAIGN_STATUSES: readonly MarketingCampaignOption<MarketingCampaignStatus>[] =
  [
    { value: 'draft', label: 'Draft', tone: 'neutral' },
    { value: 'scheduled', label: 'Planned', tone: 'primary' },
    { value: 'running', label: 'Running', tone: 'success' },
    { value: 'paused', label: 'Paused', tone: 'warning' },
    { value: 'done', label: 'Done', tone: 'neutral' },
  ];

export type MarketingCampaignChannel = 'email' | 'push' | 'social' | 'onsite';

export const MARKETING_CAMPAIGN_CHANNEL_OPTIONS: readonly MarketingCampaignOption<MarketingCampaignChannel>[] =
  [
    { value: 'email', label: 'Email', tone: 'primary' },
    { value: 'push', label: 'Push message', tone: 'neutral' },
    { value: 'social', label: 'Social', tone: 'warning' },
    { value: 'onsite', label: 'On the site', tone: 'neutral' },
  ];

/** How to show an answer: `marketingCampaignOption(MARKETING_CAMPAIGN_STATUSES, marketingCampaign.status)`. */
export function marketingCampaignOption<Value extends string>(
  options: readonly MarketingCampaignOption<Value>[],
  value: Value,
): MarketingCampaignOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}

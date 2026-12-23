import {
  MarketingCampaignLoader,
  MarketingCampaignRepository,
} from '@marketplace/entities/marketing-campaign/data-access';
import {
  MARKETING_CAMPAIGN_CHANNEL_OPTIONS,
  MARKETING_CAMPAIGN_STATUSES,
  MarketingCampaign,
  marketingCampaignTitle,
} from '@marketplace/entities/marketing-campaign/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load marketing campaigns, and what is worth knowing about each. */
export const marketingCampaignData = recordData<MarketingCampaign>({
  loader: MarketingCampaignLoader,
  repository: MarketingCampaignRepository,
  label: 'Marketing campaign',
  failed: 'We couldn’t load the marketing campaigns',
  titleOf: marketingCampaignTitle,
  sort: '-startsAt',
  statuses: MARKETING_CAMPAIGN_STATUSES,
  choices: {
    status: MARKETING_CAMPAIGN_STATUSES,
    channel: MARKETING_CAMPAIGN_CHANNEL_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'budget', label: 'Budget', kind: 'money' },
    { name: 'channel', label: 'Sent by', kind: 'choice' },
  ],
});

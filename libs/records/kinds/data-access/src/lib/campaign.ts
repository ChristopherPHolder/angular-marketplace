import {
  CampaignLoader,
  CampaignRepository,
} from '@marketplace/entities/campaign/data-access';
import {
  CAMPAIGN_GOAL_OPTIONS,
  CAMPAIGN_PLACEMENT_OPTIONS,
  CAMPAIGN_STATUSES,
  Campaign,
  campaignTitle,
} from '@marketplace/entities/campaign/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load campaigns, and what is worth knowing about each. */
export const campaignData = recordData<Campaign>({
  loader: CampaignLoader,
  repository: CampaignRepository,
  label: 'Campaign',
  failed: 'We couldn’t load the campaigns',
  titleOf: campaignTitle,
  sort: '-startsAt',
  statuses: CAMPAIGN_STATUSES,
  choices: {
    status: CAMPAIGN_STATUSES,
    goal: CAMPAIGN_GOAL_OPTIONS,
    placement: CAMPAIGN_PLACEMENT_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'budget', label: 'Budget', kind: 'money' },
    { name: 'goal', label: 'Goal', kind: 'choice' },
  ],
});

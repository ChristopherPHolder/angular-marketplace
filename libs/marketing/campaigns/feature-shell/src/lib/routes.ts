import { pagesOf } from '@marketplace/core/kinds/feature';
import { CampaignsStore } from '@marketplace/marketing/campaigns/data-access';
import { MARKETING_CAMPAIGN_VIEWS } from '@marketplace/entities/marketing-campaign/ui';

/** Messages with a goal, a budget and an end. */
export const routes = pagesOf(
  {
    domain: 'marketing/campaigns',
    access: 'permission',
    store: CampaignsStore,
    views: MARKETING_CAMPAIGN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'campaigns',
      title: 'Campaigns',
      intro: 'Every campaign, with what it spent and what it brought.',
    },
    {
      page: 'detail',
      name: 'campaign',
      title: 'Campaign',
    },
    {
      page: 'create',
      name: 'campaign-planner',
      title: 'Campaign planner',
      intro: 'Say what you want to happen, then how much it may cost.',
      submit: 'Create the campaign',
      done: 'Saved as a draft. Nothing is sent before you start it.',
    },
  ],
);

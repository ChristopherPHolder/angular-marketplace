import { pagesOf } from '@marketplace/core/kinds/feature';
import { CampaignsStore } from '@marketplace/advertising/campaigns/data-access';
import { CAMPAIGN_VIEWS } from '@marketplace/entities/campaign/ui';

/** Being seen for money. */
export const routes = pagesOf(
  {
    domain: 'advertising/campaigns',
    access: 'permission',
    store: CampaignsStore,
    views: CAMPAIGN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'ad-campaigns',
      title: 'Ad campaigns',
      intro: 'What runs, what it costs, and what it brings.',
    },
    {
      page: 'detail',
      name: 'ad-campaign',
      title: 'Ad campaign',
    },
    {
      page: 'create',
      name: 'create-a-campaign',
      title: 'Create a campaign',
      intro: 'You only pay when somebody clicks.',
      submit: 'Send it for review',
      done: 'Sent. We look at it within a day.',
    },
  ],
);

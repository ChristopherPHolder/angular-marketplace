import { pagesOf } from '@marketplace/core/kinds/feature';
import { LaunchesStore } from '@marketplace/marketing/launches/data-access';
import { MARKETING_CAMPAIGN_VIEWS } from '@marketplace/entities/marketing-campaign/ui';

/** Bringing something new into the market. */
export const routes = pagesOf(
  {
    domain: 'marketing/launches',
    access: 'permission',
    store: LaunchesStore,
    views: MARKETING_CAMPAIGN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'product-launches',
      title: 'Product launches',
      intro: 'Planned and past launches.',
    },
    {
      page: 'detail',
      name: 'launch-room',
      title: 'Launch room',
    },
    {
      page: 'create',
      name: 'plan-a-launch',
      title: 'Plan a launch',
      intro: 'Pick the day, then work backwards.',
      submit: 'Plan the launch',
      done: 'The launch is in the calendar.',
    },
  ],
);

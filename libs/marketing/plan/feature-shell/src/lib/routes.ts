import { pagesOf } from '@marketplace/core/kinds/feature';
import { PlanStore } from '@marketplace/marketing/plan/data-access';
import { MARKETING_CAMPAIGN_VIEWS } from '@marketplace/entities/marketing-campaign/ui';

/** The year of the marketing team, in time and in money. */
export const routes = pagesOf(
  {
    domain: 'marketing/plan',
    access: 'permission',
    store: PlanStore,
    views: MARKETING_CAMPAIGN_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'marketing-calendar',
      title: 'Marketing calendar',
      intro: 'What runs now, and what comes next.',
      notes: [
        {
          heading: 'Seasons',
          text: 'Plan the big weeks two months ahead. Pictures and words take longer than you think.',
        },
      ],
    },
    {
      page: 'overview',
      name: 'marketing-budget',
      title: 'Marketing budget',
      intro: 'What campaigns may spend, and what they have spent.',
      notes: [
        {
          heading: 'Money left over',
          text: 'What a campaign doesn’t spend goes back to the plan at the end of the month.',
        },
      ],
    },
  ],
);

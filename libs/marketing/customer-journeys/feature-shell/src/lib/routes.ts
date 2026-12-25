import { pagesOf } from '@marketplace/core/kinds/feature';
import { CustomerJourneysStore } from '@marketplace/marketing/customer-journeys/data-access';
import { MARKETING_CAMPAIGN_VIEWS } from '@marketplace/entities/marketing-campaign/ui';

/** Messages that follow what somebody does. */
export const routes = pagesOf(
  {
    domain: 'marketing/customer-journeys',
    access: 'permission',
    store: CustomerJourneysStore,
    views: MARKETING_CAMPAIGN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'customer-journeys',
      title: 'Customer journeys',
      intro: 'The journeys that run by themselves.',
    },
    {
      page: 'change',
      name: 'journey-canvas',
      title: 'Journey canvas',
      intro: 'What starts it, what is sent, and when it stops.',
      submit: 'Save the journey',
      done: 'Saved. People already on it keep their place.',
    },
    {
      page: 'detail',
      name: 'journey-result',
      title: 'Journey result',
    },
  ],
);

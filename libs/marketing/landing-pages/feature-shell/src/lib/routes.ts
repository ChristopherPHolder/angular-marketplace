import { pagesOf } from '@marketplace/core/kinds/feature';
import { LandingPagesStore } from '@marketplace/marketing/landing-pages/data-access';
import { MARKETING_CAMPAIGN_VIEWS } from '@marketplace/entities/marketing-campaign/ui';

/** Pages that a campaign leads to. */
export const routes = pagesOf(
  {
    domain: 'marketing/landing-pages',
    access: 'permission',
    store: LandingPagesStore,
    views: MARKETING_CAMPAIGN_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'landing-pages',
      title: 'Landing pages',
      intro: 'Every page campaigns lead to.',
    },
    {
      page: 'detail',
      name: 'landing-page',
      title: 'Landing page',
    },
    {
      page: 'change',
      name: 'landing-page-editor',
      title: 'Landing page editor',
      intro: 'One promise, one picture, one button.',
      submit: 'Save the page',
      done: 'Saved.',
    },
  ],
);

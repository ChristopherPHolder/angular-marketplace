import { pagesOf } from '@marketplace/core/kinds/feature';
import { CustomersStoriesStore } from '@marketplace/company-site/customers-stories/data-access';
import { ARTICLE_VIEWS } from '@marketplace/entities/article/ui';

/** What others did with the market. */
export const routes = pagesOf(
  {
    domain: 'company-site/customers-stories',
    store: CustomersStoriesStore,
    views: ARTICLE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'customer-stories',
      title: 'Customer stories',
      intro: 'Sellers who grew here, in their own words.',
      always: { kind: 'story' },
      asCards: true,
    },
    {
      page: 'detail',
      name: 'customer-story',
      title: 'Customer story',
    },
  ],
);

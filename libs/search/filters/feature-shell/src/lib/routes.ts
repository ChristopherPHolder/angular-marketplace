import { pagesOf } from '@marketplace/core/kinds/feature';
import { FiltersStore } from '@marketplace/search/filters/data-access';
import { CATEGORY_VIEWS } from '@marketplace/entities/category/ui';

/** How a search gets narrower. */
export const routes = pagesOf(
  {
    domain: 'search/filters',
    isAlwaysOn: true,
    store: FiltersStore,
    views: CATEGORY_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'list',
      name: 'all-filters',
      title: 'All filters',
      intro: 'Everything you can narrow a search down by.',
      asCards: true,
    },
  ],
);

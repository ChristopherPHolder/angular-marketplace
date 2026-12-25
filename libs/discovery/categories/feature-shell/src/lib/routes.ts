import { pagesOf } from '@marketplace/core/kinds/feature';
import { CategoriesStore } from '@marketplace/discovery/categories/data-access';
import { CATEGORY_VIEWS } from '@marketplace/entities/category/ui';

/** The way a market sorts what it has. */
export const routes = pagesOf(
  {
    domain: 'discovery/categories',
    store: CategoriesStore,
    views: CATEGORY_VIEWS,
    isOnShow: true,
  },
  [
    {
      page: 'own',
      name: 'category-index',
      title: 'All categories',
      load: async () =>
        (
          await import(
            '@marketplace/discovery/categories/feature-category-index'
          )
        ).CategoryIndexPage,
    },
    {
      page: 'detail',
      name: 'category',
      title: 'Category',
    },
  ],
);

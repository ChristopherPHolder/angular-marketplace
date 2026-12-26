import { pagesOf } from '@marketplace/core/kinds/feature';

/** The way a market sorts what it has. */
export const routes = pagesOf({ domain: 'discovery/categories' }, [
  {
    page: 'own',
    name: 'category-index',
    title: 'All categories',
    load: async () =>
      (await import('@marketplace/discovery/categories/feature-category-index'))
        .CategoryIndexPage,
  },
  {
    page: 'own',
    name: 'category',
    title: 'Category',
    needsId: true,
    load: async () =>
      (await import('@marketplace/discovery/categories/feature-category'))
        .CategoryPage,
  },
]);

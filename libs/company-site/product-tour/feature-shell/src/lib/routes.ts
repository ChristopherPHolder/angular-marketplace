import { pagesOf } from '@marketplace/core/kinds/feature';
import { ProductTourStore } from '@marketplace/company-site/product-tour/data-access';
import { ARTICLE_VIEWS } from '@marketplace/entities/article/ui';

/** Showing what the market can do. */
export const routes = pagesOf(
  {
    domain: 'company-site/product-tour',
    store: ProductTourStore,
    views: ARTICLE_VIEWS,
  },
  [
    {
      page: 'overview',
      name: 'product-tour',
      title: 'Product tour',
      intro: 'The parts of the market, one after the other.',
    },
    {
      page: 'list',
      name: 'features',
      title: 'Features',
      intro: 'Everything it can do, one by one.',
      always: { kind: 'feature' },
      asCards: true,
    },
    {
      page: 'detail',
      name: 'feature',
      title: 'Feature',
    },
  ],
);

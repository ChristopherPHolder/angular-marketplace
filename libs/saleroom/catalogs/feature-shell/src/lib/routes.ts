import { pagesOf } from '@marketplace/core/kinds/feature';
import { CatalogsStore } from '@marketplace/saleroom/catalogs/data-access';
import { AUCTION_SALE_VIEWS } from '@marketplace/entities/auction-sale/ui';

/** The catalog of each sale, for everyone. */
export const routes = pagesOf(
  {
    domain: 'saleroom/catalogs',
    store: CatalogsStore,
    views: AUCTION_SALE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'sale-catalogs',
      title: 'Sale catalogs',
      intro: 'Coming sales and what is in them.',
      asCards: true,
    },
    {
      page: 'detail',
      name: 'sale-catalog',
      title: 'Sale catalog',
    },
  ],
);

import { pagesOf } from '@marketplace/core/kinds/feature';
import { SalesStore } from '@marketplace/saleroom/sales/data-access';
import { AUCTION_SALE_VIEWS } from '@marketplace/entities/auction-sale/ui';

/** Sales by auction. */
export const routes = pagesOf(
  {
    domain: 'saleroom/sales',
    access: 'permission',
    store: SalesStore,
    views: AUCTION_SALE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'auction-sales',
      title: 'Auction sales',
      intro: 'Every sale, with its dates and what it brought.',
    },
    {
      page: 'detail',
      name: 'auction-sale',
      title: 'Auction sale',
    },
    {
      page: 'create',
      name: 'plan-a-sale',
      title: 'Plan a sale',
      intro: 'A name, a date, and what buyers pay on top.',
      submit: 'Plan the sale',
      done: 'It is planned. Add the lots next.',
    },
  ],
);

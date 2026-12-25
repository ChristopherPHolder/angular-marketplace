import { pagesOf } from '@marketplace/core/kinds/feature';
import { SupplierPricesStore } from '@marketplace/purchasing/supplier-prices/data-access';
import { SUPPLIER_PRICE_VIEWS } from '@marketplace/entities/supplier-price/ui';

/** What suppliers ask. */
export const routes = pagesOf(
  {
    domain: 'purchasing/supplier-prices',
    access: 'permission',
    store: SupplierPricesStore,
    views: SUPPLIER_PRICE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'supplier-prices',
      title: 'Supplier prices',
      intro: 'Every offer, with minimum amounts and delivery times.',
    },
    {
      page: 'overview',
      name: 'compare-suppliers',
      title: 'Compare suppliers',
      intro: 'Price, delivery time and reliability next to each other.',
      notes: [
        {
          heading: 'Cheapest is not best',
          text: 'A low price with a long wait can leave the shelf empty.',
        },
      ],
    },
  ],
);

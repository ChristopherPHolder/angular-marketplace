import { pagesOf } from '@marketplace/core/kinds/feature';
import { AgreedPricesStore } from '@marketplace/business/agreed-prices/data-access';

/** Prices agreed for your company. */
export const routes = pagesOf(
  {
    domain: 'business/agreed-prices',
    access: 'signed-in',
    store: AgreedPricesStore,
  },
  [
    {
      page: 'own-list',
      name: 'agreed-prices',
      title: 'Agreed prices',
      intro: 'What your company pays, next to what others pay.',
      columns: [
        { name: 'article', label: 'Article', type: 'text' },
        { name: 'price', label: 'Your price', type: 'number' },
        { name: 'normalPrice', label: 'Normal price', type: 'number' },
        { name: 'validUntil', label: 'Valid until', type: 'date' },
      ],
    },
  ],
);

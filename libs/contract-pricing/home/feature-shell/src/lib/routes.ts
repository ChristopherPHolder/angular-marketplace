import { CONTRACT_VIEWS } from '@marketplace/entities/contract/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { HomeStore } from '@marketplace/contract-pricing/home/data-access';
import { PRICE_LIST_VIEWS } from '@marketplace/entities/price-list/ui';

/** Price lists and the agreements behind them. */
export const routes = pagesOf(
  {
    domain: 'contract-pricing/home',
    access: 'permission',
    store: HomeStore,
    views: PRICE_LIST_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'price-lists',
      title: 'Price lists',
      intro: 'Every list, who it applies to and when it is valid.',
    },
    {
      page: 'detail',
      name: 'price-list',
      title: 'Price list',
    },
    {
      page: 'create',
      name: 'create-a-price-list',
      title: 'Create a price list',
      intro: 'Start a new set of prices for some buyers.',
      submit: 'Create it',
      done: 'The list is created. Add prices next.',
    },
    {
      page: 'overview',
      name: 'pricing-overview',
      title: 'Pricing overview',
      intro: 'Lists going live, running out and contracts behind them.',
      views: CONTRACT_VIEWS,
      all: 'contracts',
      notes: [
        {
          heading: 'Name lists well',
          text: 'A clear name saves mistakes when assigning them.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'copy-a-price-list',
      title: 'Copy a price list',
      intro: 'Start from a list that already works.',
      submit: 'Copy it',
      done: 'The copy is ready to adjust.',
      steps: [
        {
          name: 'Copy',
          schema: {
            fields: [
              {
                name: 'listCopy',
                label: 'List to copy',
                type: 'text',
                required: true,
              },
              {
                name: 'newName',
                label: 'New name',
                type: 'text',
                required: true,
              },
              {
                name: 'changeAllPrices',
                label: 'Change all prices by percent',
                type: 'number',
                min: -50,
                max: 100,
              },
              {
                name: 'validFrom',
                label: 'Valid from',
                type: 'date',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);

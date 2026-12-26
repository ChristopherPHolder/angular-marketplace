import { toOptions } from '@marketplace/core/forms/util';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CrossSellStore } from '@marketplace/merchandising/cross-sell/data-access';
import { BUSINESS_RULE_VIEWS } from '@marketplace/entities/business-rule/ui';

/** What is offered next to what. */
export const routes = pagesOf(
  {
    domain: 'merchandising/cross-sell',
    access: 'permission',
    store: CrossSellStore,
    views: BUSINESS_RULE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'product-pairings',
      title: 'Product pairings',
      intro: 'Which goods are suggested together, and why.',
    },
    {
      page: 'detail',
      name: 'product-pairing',
      title: 'Product pairing',
    },
    {
      page: 'ask',
      name: 'pair-products',
      title: 'Pair products',
      intro: 'Suggest one thing to whoever looks at another.',
      submit: 'Pair them',
      done: 'Shoppers will see the suggestion.',
      steps: [
        {
          name: 'Pair',
          schema: {
            fields: [
              {
                name: 'itemLooked',
                label: 'Item looked at',
                type: 'text',
                required: true,
              },
              {
                name: 'itemSuggested',
                label: 'Item suggested',
                type: 'text',
                required: true,
              },
              {
                name: 'bothDirections',
                label: 'Both directions',
                type: 'yes-no',
              },
            ],
          },
        },
        {
          name: 'Shown',
          schema: {
            fields: [
              {
                name: 'where',
                label: 'Where',
                type: 'choice',
                required: true,
                options: toOptions(['Listing page', 'Bag', 'Checkout']),
              },
              {
                name: 'labelAboveSuggestion',
                label: 'Label above the suggestion',
                type: 'text',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'basket-affinity',
      title: 'Basket affinity',
      intro: 'What people buy together without being asked.',
      views: ITEM_VIEWS,
      all: 'items',
    },
    {
      page: 'ask',
      name: 'import-pairings',
      title: 'Import pairings',
      intro: 'Bring pairings from a spreadsheet instead of typing each.',
      submit: 'Check the file',
      done: 'We read the file and list what didn’t match.',
      steps: [
        {
          name: 'File',
          schema: {
            fields: [
              {
                name: 'linkFile',
                label: 'Link to the file',
                type: 'link',
                required: true,
              },
              {
                name: 'replaceExistingPairings',
                label: 'Replace existing pairings',
                type: 'yes-no',
              },
              { name: 'note', label: 'Note', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);

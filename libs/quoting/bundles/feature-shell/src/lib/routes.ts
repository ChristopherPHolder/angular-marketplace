import { PRICE_LIST_VIEWS } from '@marketplace/entities/price-list/ui';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { BundlesStore } from '@marketplace/quoting/bundles/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** Products sold together at one price. */
export const routes = pagesOf(
  {
    domain: 'quoting/bundles',
    access: 'permission',
    store: BundlesStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'quote-bundles',
      title: 'Quote bundles',
      intro: 'Bundles your team can add to a quote.',
      views: PRICE_LIST_VIEWS,
      all: 'priceLists',
    },
    {
      page: 'detail',
      name: 'quote-bundle',
      title: 'Quote bundle',
    },
    {
      page: 'ask',
      name: 'compose-a-bundle',
      title: 'Compose a bundle',
      intro: 'Group things that belong together.',
      submit: 'Save the bundle',
      done: 'The bundle can be quoted now.',
      steps: [
        {
          name: 'Bundle',
          schema: {
            fields: [
              {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                autocomplete: 'name',
              },
              {
                name: 'productNumbersOne',
                label: 'Product numbers, one per line',
                type: 'long-text',
                required: true,
              },
              {
                name: 'bundlePrice',
                label: 'Bundle price',
                type: 'number',
                required: true,
                min: 0,
                max: 1000000,
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'bundle-margin',
      title: 'Bundle margin',
      intro: 'What each bundle earns compared with its parts.',
      notes: [
        {
          heading: 'Hidden costs',
          text: 'Packing several items together costs time too.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'retire-a-bundle',
      title: 'Retire a bundle',
      intro: 'Take a bundle off the shelf.',
      submit: 'Retire it',
      done: 'Retired. Open quotes keep their price.',
      steps: [
        {
          name: 'Retire',
          schema: {
            fields: [
              {
                name: 'bundleName',
                label: 'Bundle name',
                type: 'text',
                required: true,
              },
              {
                name: 'lastDay',
                label: 'Last day',
                type: 'date',
                required: true,
              },
              {
                name: 'replacementBundle',
                label: 'Replacement bundle',
                type: 'text',
              },
            ],
          },
        },
      ],
    },
  ],
);

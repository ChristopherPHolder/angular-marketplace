import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { NewProductsStore } from '@marketplace/planning/new-products/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** Bringing new goods in with no history to lean on. */
export const routes = pagesOf(
  {
    domain: 'planning/new-products',
    access: 'permission',
    store: NewProductsStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'product-introductions',
      title: 'Product introductions',
      intro: 'New items and how far they are.',
    },
    {
      page: 'detail',
      name: 'product-introduction',
      title: 'Product introduction',
    },
    {
      page: 'ask',
      name: 'forecast-a-new-product',
      title: 'Forecast a new product',
      intro: 'Guess well, using something similar.',
      submit: 'Save the estimate',
      done: 'The estimate is saved.',
      steps: [
        {
          name: 'Estimate',
          schema: {
            fields: [
              {
                name: 'newItemName',
                label: 'New item name',
                type: 'text',
                required: true,
              },
              {
                name: 'similarItem',
                label: 'Similar item',
                type: 'text',
                required: true,
              },
              {
                name: 'firstMonthUnits',
                label: 'First month units',
                type: 'number',
                required: true,
                min: 0,
                max: 1000000,
              },
              {
                name: 'confidence',
                label: 'Confidence',
                type: 'choice',
                options: toOptions(['Low', 'Medium', 'High']),
              },
            ],
          },
        },
      ],
    },
    {
      page: 'overview',
      name: 'launch-accuracy',
      title: 'Launch accuracy',
      intro: 'How first guesses compared with sales.',
      notes: [
        {
          heading: 'Watch week two',
          text: 'The first week is curiosity. The second tells you what to reorder.',
        },
      ],
    },
    {
      page: 'ask',
      name: 'pick-a-comparable-item',
      title: 'Pick a comparable item',
      intro: 'Choose the older item whose history fits best.',
      submit: 'Pick it',
      done: 'The comparison is set.',
      steps: [
        {
          name: 'Comparison',
          schema: {
            fields: [
              {
                name: 'itemBeingLaunched',
                label: 'Item being launched',
                type: 'text',
                required: true,
              },
              {
                name: 'olderItem',
                label: 'Older item',
                type: 'text',
                required: true,
              },
              {
                name: 'theyShare',
                label: 'What they share',
                type: 'choice',
                options: toOptions([
                  'Price level',
                  'Audience',
                  'Season',
                  'All of these',
                ]),
              },
            ],
          },
        },
      ],
    },
  ],
);

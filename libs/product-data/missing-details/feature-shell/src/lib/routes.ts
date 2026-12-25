import { pagesOf } from '@marketplace/core/kinds/feature';
import { MissingDetailsStore } from '@marketplace/product-data/missing-details/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** Items that are not finished. */
export const routes = pagesOf(
  {
    domain: 'product-data/missing-details',
    access: 'permission',
    store: MissingDetailsStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'missing-details',
      title: 'Missing details',
      intro: 'Items that still lack something a buyer needs.',
      always: { status: 'draft' },
    },
    {
      page: 'ask',
      name: 'fill-in-details',
      title: 'Fill in details',
      intro: 'Fill in what you know. Leave the rest for the next person.',
      submit: 'Save the details',
      done: 'Saved. The item is a step closer to the shop.',
      steps: [
        {
          name: 'Which',
          schema: {
            fields: [
              {
                name: 'itemNumber',
                label: 'Item number',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Details',
          schema: {
            fields: [
              { name: 'brand', label: 'Brand', type: 'text' },
              {
                name: 'weightKilograms',
                label: 'Weight in kilograms',
                type: 'number',
                min: 0,
                max: 10000,
              },
              { name: 'barcode', label: 'Barcode', type: 'text' },
              { name: 'description', label: 'Description', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);

import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { PriceTagsStore } from '@marketplace/stores/price-tags/data-access';

/** Labels on the shelves. */
export const routes = pagesOf(
  { domain: 'stores/price-tags', access: 'permission', store: PriceTagsStore },
  [
    {
      page: 'own-list',
      name: 'price-tags',
      title: 'Price tags',
      intro: 'Which labels need printing after a price change.',
      columns: [
        { name: 'item', label: 'Item', type: 'text' },
        { name: 'price', label: 'Price', type: 'number' },
        { name: 'unit', label: 'Unit', type: 'text' },
        { name: 'changed', label: 'Changed', type: 'date' },
        { name: 'printed', label: 'Printed', type: 'yes' },
      ],
    },
    {
      page: 'ask',
      name: 'print-price-tags',
      title: 'Print price tags',
      intro: 'Print only what changed, unless a shelf has lost its labels.',
      submit: 'Print them',
      done: 'Sent to the printer.',
      about: 'listing',
      steps: [
        {
          name: 'Which',
          schema: {
            fields: [
              {
                name: 'whichTags',
                label: 'Which tags?',
                type: 'choice',
                required: true,
                options: toOptions(['Changed only', 'One item', 'Whole shelf']),
              },
              { name: 'itemShelf', label: 'Item or shelf', type: 'text' },
            ],
          },
        },
        {
          name: 'Paper',
          schema: {
            fields: [
              {
                name: 'size',
                label: 'Size',
                type: 'choice',
                required: true,
                options: toOptions(['Small', 'Shelf strip', 'Poster']),
              },
              {
                name: 'copies',
                label: 'Copies',
                type: 'number',
                min: 1,
                max: 20,
              },
            ],
          },
        },
      ],
    },
  ],
);

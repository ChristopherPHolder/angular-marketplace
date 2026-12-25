import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RelatedItemsStore } from '@marketplace/product-data/related-items/data-access';

/** What goes with what. */
export const routes = pagesOf(
  {
    domain: 'product-data/related-items',
    access: 'permission',
    store: RelatedItemsStore,
  },
  [
    {
      page: 'own-list',
      name: 'related-items',
      title: 'Related items',
      intro: 'Accessories, spare parts and alternatives.',
      columns: [
        { name: 'item', label: 'Item', type: 'text' },
        { name: 'goes', label: 'Goes with', type: 'text' },
        { name: 'relation', label: 'Relation', type: 'text' },
        { name: 'shown', label: 'Shown', type: 'yes' },
      ],
    },
    {
      page: 'ask',
      name: 'relate-items',
      title: 'Relate items',
      intro: 'Only relate what really helps the buyer.',
      submit: 'Relate them',
      done: 'Related. The shop shows it from tomorrow.',
      steps: [
        {
          name: 'Items',
          schema: {
            fields: [
              {
                name: 'firstItemNumber',
                label: 'First item number',
                type: 'text',
                required: true,
              },
              {
                name: 'secondItemNumber',
                label: 'Second item number',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'How',
          schema: {
            fields: [
              {
                name: 'relation',
                label: 'Relation',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Accessory',
                  'Spare part',
                  'Alternative',
                  'Successor',
                ]),
              },
              { name: 'bothWays', label: 'Both ways', type: 'yes-no' },
            ],
          },
        },
      ],
    },
  ],
);

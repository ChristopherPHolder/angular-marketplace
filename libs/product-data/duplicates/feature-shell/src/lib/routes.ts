import { pagesOf } from '@marketplace/core/kinds/feature';
import { DuplicatesStore } from '@marketplace/product-data/duplicates/data-access';

/** The same thing twice. */
export const routes = pagesOf(
  {
    domain: 'product-data/duplicates',
    access: 'permission',
    store: DuplicatesStore,
  },
  [
    {
      page: 'own-list',
      name: 'possible-duplicates',
      title: 'Possible duplicates',
      intro: 'Pairs that may be one item.',
      columns: [
        { name: 'item', label: 'Item', type: 'text' },
        { name: 'looksLike', label: 'Looks like', type: 'text' },
        { name: 'sameBarcode', label: 'Same barcode', type: 'yes' },
        { name: 'match', label: 'Match', type: 'number' },
      ],
    },
    {
      page: 'ask',
      name: 'merge-items',
      title: 'Merge items',
      intro: 'Merging cannot be undone. Look twice.',
      submit: 'Merge them',
      done: 'Merged. Old numbers lead to the item you kept.',
      steps: [
        {
          name: 'Items',
          schema: {
            fields: [
              {
                name: 'keepThisItem',
                label: 'Keep this item number',
                type: 'text',
                required: true,
              },
              {
                name: 'removeThisItem',
                label: 'Remove this item number',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Check',
          schema: {
            fields: [
              {
                name: 'whyAreThey',
                label: 'Why are they the same?',
                type: 'long-text',
              },
              {
                name: 'iComparedBoth',
                label: 'I compared both',
                type: 'yes-no',
                required: true,
              },
            ],
          },
        },
      ],
    },
  ],
);

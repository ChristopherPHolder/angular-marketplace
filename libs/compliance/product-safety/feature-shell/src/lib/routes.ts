import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ProductSafetyStore } from '@marketplace/compliance/product-safety/data-access';
import { ITEM_VIEWS } from '@marketplace/entities/item/ui';

/** Things that must be safe to sell. */
export const routes = pagesOf(
  {
    domain: 'compliance/product-safety',
    access: 'permission',
    store: ProductSafetyStore,
    views: ITEM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'safety-checks',
      title: 'Safety checks',
      intro: 'Items that wait for a check.',
      always: { status: 'review' },
    },
    {
      page: 'ask',
      name: 'check-an-item',
      title: 'Check an item',
      intro: 'Look for the certificate, try it, and say what you found.',
      submit: 'Record the check',
      done: 'The result is recorded.',
      steps: [
        {
          name: 'Item',
          schema: {
            fields: [
              {
                name: 'itemNumber',
                label: 'Item number',
                type: 'text',
                required: true,
              },
              {
                name: 'checked',
                label: 'Checked on',
                type: 'date',
                required: true,
              },
            ],
          },
        },
        {
          name: 'Result',
          schema: {
            fields: [
              {
                name: 'certificateThere',
                label: 'Certificate is there',
                type: 'yes-no',
              },
              {
                name: 'outcome',
                label: 'Outcome',
                type: 'choice',
                required: true,
                options: toOptions(['Safe', 'Safe with a warning', 'Not safe']),
              },
              { name: 'saw', label: 'What you saw', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);

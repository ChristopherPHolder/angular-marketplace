import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { ReturnedGoodsStore } from '@marketplace/warehouse/returned-goods/data-access';
import { CLAIM_VIEWS } from '@marketplace/entities/claim/ui';

/** Looking at what comes back. */
export const routes = pagesOf(
  {
    domain: 'warehouse/returned-goods',
    access: 'permission',
    store: ReturnedGoodsStore,
    views: CLAIM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'returned-parcels',
      title: 'Returned parcels',
      intro: 'What buyers sent back, waiting to be opened.',
    },
    {
      page: 'ask',
      name: 'check-a-returned-item',
      title: 'Check a returned item',
      intro: 'Look at it before you decide where it goes.',
      submit: 'Finish the check',
      done: 'Checked. The buyer hears from us today.',
      steps: [
        {
          name: 'Which',
          schema: {
            fields: [
              {
                name: 'returnNumber',
                label: 'Return number',
                type: 'text',
                required: true,
              },
            ],
          },
        },
        {
          name: 'State',
          schema: {
            fields: [
              {
                name: 'condition',
                label: 'Condition',
                type: 'choice',
                required: true,
                options: toOptions(['As new', 'Used', 'Damaged', 'Incomplete']),
              },
              {
                name: 'whereGo',
                label: 'Where does it go?',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Back to stock',
                  'Repair',
                  'Back to supplier',
                  'Recycle',
                ]),
              },
              { name: 'saw', label: 'What you saw', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);

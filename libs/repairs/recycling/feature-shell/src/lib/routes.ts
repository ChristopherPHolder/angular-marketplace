import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { RecyclingStore } from '@marketplace/repairs/recycling/data-access';
import { REPAIR_VIEWS } from '@marketplace/entities/repair/ui';

/** What can’t be repaired. */
export const routes = pagesOf(
  {
    domain: 'repairs/recycling',
    access: 'permission',
    store: RecyclingStore,
    views: REPAIR_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'items-to-recycle',
      title: 'Items to recycle',
      intro: 'Things nobody will repair, waiting to leave.',
      always: { status: 'cancelled' },
    },
    {
      page: 'ask',
      name: 'hand-over-for-recycling',
      title: 'Hand over for recycling',
      intro: 'Say what leaves, and who takes it.',
      submit: 'Hand it over',
      done: 'Recorded. Keep the slip they give you.',
      steps: [
        {
          name: 'Load',
          schema: {
            fields: [
              {
                name: 'whatIsIt',
                label: 'What is it?',
                type: 'choice',
                required: true,
                options: toOptions([
                  'Electronics',
                  'Batteries',
                  'Metal',
                  'Wood',
                  'Mixed',
                ]),
              },
              {
                name: 'weightKilograms',
                label: 'Weight in kilograms',
                type: 'number',
                required: true,
                min: 1,
                max: 10000,
              },
            ],
          },
        },
        {
          name: 'Receiver',
          schema: {
            fields: [
              {
                name: 'company',
                label: 'Company',
                type: 'text',
                required: true,
              },
              { name: 'day', label: 'Day', type: 'date', required: true },
              {
                name: 'theySigned',
                label: 'They signed for it',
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

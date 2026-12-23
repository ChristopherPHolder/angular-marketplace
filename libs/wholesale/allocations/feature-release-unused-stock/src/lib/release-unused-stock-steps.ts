import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Release unused stock” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Release',
    schema: {
      fields: [
        {
          name: 'articleNumber',
          label: 'Article number',
          type: 'text',
          required: true,
        },
        {
          name: 'olderThanMany',
          label: 'Older than how many days',
          type: 'number',
          required: true,
          min: 1,
          max: 180,
        },
      ],
    },
  },
  {
    name: 'Next step',
    schema: {
      fields: [
        {
          name: 'offer',
          label: 'Offer it to',
          type: 'choice',
          required: true,
          options: toOptions([
            'The waiting list',
            'All dealers',
            'Our own shop',
          ]),
        },
      ],
    },
  },
];

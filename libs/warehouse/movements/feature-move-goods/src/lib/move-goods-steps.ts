import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Move goods” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'What',
    schema: {
      fields: [
        {
          name: 'itemNumber',
          label: 'Item number',
          type: 'text',
          required: true,
        },
        {
          name: 'many',
          label: 'How many',
          type: 'number',
          required: true,
          min: 1,
          max: 10000,
        },
      ],
    },
  },
  {
    name: 'Where',
    schema: {
      fields: [
        {
          name: 'fromWhichPlace',
          label: 'From which place',
          type: 'text',
          required: true,
        },
        {
          name: 'whichPlace',
          label: 'To which place',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Why',
    schema: {
      fields: [
        {
          name: 'reason',
          label: 'Reason',
          type: 'choice',
          options: toOptions([
            'Make room',
            'Restock the shop',
            'Keep it cool',
            'Something else',
          ]),
        },
      ],
    },
  },
];

import { FormStep } from '@marketplace/core/forms/util';

/** What “Count a place” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Place',
    schema: {
      fields: [
        {
          name: 'whichPlace',
          label: 'Which place',
          type: 'text',
          required: true,
        },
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
    name: 'Count',
    schema: {
      fields: [
        {
          name: 'manyAreThere',
          label: 'How many are there?',
          type: 'number',
          required: true,
          min: 0,
          max: 100000,
        },
        {
          name: 'anythingUnusual',
          label: 'Anything unusual',
          type: 'long-text',
        },
      ],
    },
  },
];

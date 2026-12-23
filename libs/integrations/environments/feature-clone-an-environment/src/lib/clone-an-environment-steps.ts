import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Clone an environment” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Source',
    schema: {
      fields: [
        {
          name: 'copyFrom',
          label: 'Copy from',
          type: 'choice',
          required: true,
          options: toOptions(['Production', 'Staging', 'Test']),
        },
        {
          name: 'nameNewOne',
          label: 'Name of the new one',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Data',
    schema: {
      fields: [
        {
          name: 'includeSampleData',
          label: 'Include sample data',
          type: 'yes-no',
        },
        {
          name: 'deleteAfterMany',
          label: 'Delete it after how many days',
          type: 'number',
          min: 1,
          max: 90,
        },
      ],
    },
  },
];

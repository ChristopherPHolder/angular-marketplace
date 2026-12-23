import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Schedule a sync” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'What',
    schema: {
      fields: [
        {
          name: 'connectionName',
          label: 'Connection name',
          type: 'text',
          required: true,
        },
        {
          name: 'data',
          label: 'Data',
          type: 'choice',
          required: true,
          options: toOptions(['Orders', 'Stock', 'Prices', 'Everything']),
        },
      ],
    },
  },
  {
    name: 'When',
    schema: {
      fields: [
        {
          name: 'often',
          label: 'How often',
          type: 'choice',
          required: true,
          options: toOptions(['Every 15 minutes', 'Hourly', 'Nightly']),
        },
        { name: 'firstRun', label: 'First run on', type: 'date' },
      ],
    },
  },
];

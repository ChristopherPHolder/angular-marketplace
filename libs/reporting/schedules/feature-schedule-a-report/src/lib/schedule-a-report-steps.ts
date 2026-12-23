import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Schedule a report” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Report',
    schema: {
      fields: [
        {
          name: 'reportName',
          label: 'Report name',
          type: 'text',
          required: true,
        },
        {
          name: 'often',
          label: 'How often',
          type: 'choice',
          required: true,
          options: toOptions(['Daily', 'Weekly', 'Monthly']),
        },
      ],
    },
  },
  {
    name: 'Delivery',
    schema: {
      fields: [
        { name: 'at', label: 'At', type: 'time' },
        {
          name: 'as',
          label: 'As',
          type: 'choice',
          required: true,
          options: toOptions(['PDF', 'Spreadsheet', 'Link']),
        },
        { name: 'skipWhenEmpty', label: 'Skip it when empty', type: 'yes-no' },
      ],
    },
  },
];

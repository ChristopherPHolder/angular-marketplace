import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Pick columns and filters” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Columns',
    schema: {
      fields: [
        {
          name: 'dataSet',
          label: 'Data set',
          type: 'choice',
          required: true,
          options: toOptions(['Sales', 'Listings', 'Sellers', 'Payments']),
        },
        {
          name: 'columns',
          label: 'Columns',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Filters',
    schema: {
      fields: [
        { name: 'fromDate', label: 'From date', type: 'date' },
        {
          name: 'groupBy',
          label: 'Group by',
          type: 'choice',
          options: toOptions(['Day', 'Week', 'Month', 'Category']),
        },
      ],
    },
  },
];

import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Allocate scarce stock” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Stock',
    schema: {
      fields: [
        {
          name: 'articleNumber',
          label: 'Article number',
          type: 'text',
          required: true,
        },
        {
          name: 'unitsSplit',
          label: 'Units to split',
          type: 'number',
          required: true,
          min: 1,
          max: 100000,
        },
      ],
    },
  },
  {
    name: 'Rule',
    schema: {
      fields: [
        {
          name: 'splitBy',
          label: 'Split by',
          type: 'choice',
          required: true,
          options: toOptions([
            'Last year’s sales',
            'Equal shares',
            'Order date',
          ]),
        },
        {
          name: 'largestSharePer',
          label: 'Largest share per dealer in percent',
          type: 'number',
          min: 1,
          max: 100,
        },
        { name: 'holdUntil', label: 'Hold until', type: 'date' },
      ],
    },
  },
];

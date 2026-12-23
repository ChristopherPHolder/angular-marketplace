import { FormStep } from '@marketplace/core/forms/util';

/** What “File an import tax return” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Return',
    schema: {
      fields: [
        { name: 'country', label: 'Country', type: 'text', required: true },
        {
          name: 'periodFrom',
          label: 'Period from',
          type: 'date',
          required: true,
        },
        {
          name: 'periodUntil',
          label: 'Period until',
          type: 'date',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Figures',
    schema: {
      fields: [
        {
          name: 'salesPeriod',
          label: 'Sales in the period',
          type: 'number',
          required: true,
          min: 0,
          max: 100000000,
        },
        {
          name: 'taxDue',
          label: 'Tax due',
          type: 'number',
          required: true,
          min: 0,
          max: 100000000,
        },
      ],
    },
  },
];

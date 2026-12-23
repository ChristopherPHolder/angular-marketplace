import { FormStep } from '@marketplace/core/forms/util';

/** What “Reserve overflow space” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Reserve overflow space',
    schema: {
      fields: [
        {
          name: 'nearWhichSite',
          label: 'Near which site?',
          type: 'text',
          required: true,
        },
        { name: 'fromDate', label: 'From date', type: 'date', required: true },
        { name: 'date', label: 'To date', type: 'date', required: true },
        {
          name: 'palletsNeeded',
          label: 'Pallets needed',
          type: 'number',
          required: true,
          min: 1,
          max: 10000,
        },
      ],
    },
  },
];

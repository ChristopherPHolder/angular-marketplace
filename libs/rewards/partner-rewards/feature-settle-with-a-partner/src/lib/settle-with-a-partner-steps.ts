import { FormStep } from '@marketplace/core/forms/util';

/** What “Settle with a partner” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Settlement',
    schema: {
      fields: [
        {
          name: 'partnerName',
          label: 'Partner name',
          type: 'text',
          required: true,
        },
        { name: 'from', label: 'From', type: 'date', required: true },
        { name: 'until', label: 'Until', type: 'date', required: true },
      ],
    },
  },
  {
    name: 'Money',
    schema: {
      fields: [
        {
          name: 'agreedRatePer',
          label: 'Agreed rate per point',
          type: 'number',
          min: 0,
          max: 10,
        },
        { name: 'attachStatement', label: 'Attach statement', type: 'yes-no' },
      ],
    },
  },
];

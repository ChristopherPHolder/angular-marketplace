import { FormStep } from '@marketplace/core/forms/util';

/** What “Open a destination” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Country',
    schema: {
      fields: [
        { name: 'country', label: 'Country', type: 'text', required: true },
        { name: 'wantedOpening', label: 'Wanted opening', type: 'date' },
      ],
    },
  },
  {
    name: 'Case',
    schema: {
      fields: [
        {
          name: 'whyThisCountry',
          label: 'Why this country',
          type: 'long-text',
          required: true,
        },
        {
          name: 'expectedOrdersPer',
          label: 'Expected orders per month',
          type: 'number',
          min: 0,
          max: 1000000,
        },
      ],
    },
  },
];

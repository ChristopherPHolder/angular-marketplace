import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Grant a territory” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Territory',
    schema: {
      fields: [
        {
          name: 'dealerNumber',
          label: 'Dealer number',
          type: 'text',
          required: true,
        },
        {
          name: 'postalCodeRanges',
          label: 'Postal code ranges',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Terms',
    schema: {
      fields: [
        {
          name: 'exclusivity',
          label: 'Exclusivity',
          type: 'choice',
          required: true,
          options: toOptions(['Exclusive', 'Preferred', 'Shared']),
        },
        { name: 'ends', label: 'Ends on', type: 'date' },
        {
          name: 'yearlySalesNeeded',
          label: 'Yearly sales needed to keep it in euro',
          type: 'number',
          min: 0,
          max: 10000000,
        },
      ],
    },
  },
];

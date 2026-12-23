import { FormStep } from '@marketplace/core/forms/util';

/** What “Schedule a payout run” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Run',
    schema: {
      fields: [
        { name: 'pay', label: 'Pay on', type: 'date', required: true },
        {
          name: 'includeSalesUp',
          label: 'Include sales up to',
          type: 'date',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Filter',
    schema: {
      fields: [
        {
          name: 'smallestPayoutEuro',
          label: 'Smallest payout in euro',
          type: 'number',
          min: 0,
          max: 10000,
        },
        {
          name: 'skipSellersUnder',
          label: 'Skip sellers under review',
          type: 'yes-no',
        },
      ],
    },
  },
];

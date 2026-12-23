import { FormStep } from '@marketplace/core/forms/util';

/** What “Leave a bid” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Lot',
    schema: {
      fields: [
        {
          name: 'lotNumber',
          label: 'Lot number',
          type: 'number',
          required: true,
          min: 1,
          max: 10000,
        },
        {
          name: 'highestBid',
          label: 'Your highest bid',
          type: 'number',
          required: true,
          min: 1,
          max: 10000000,
        },
      ],
    },
  },
  {
    name: 'Contact',
    schema: {
      fields: [
        {
          name: 'phone',
          label: 'Phone',
          type: 'phone',
          required: true,
          autocomplete: 'tel',
        },
        {
          name: 'callMeIf',
          label: 'Call me if the lot passes my limit',
          type: 'yes-no',
        },
      ],
    },
  },
];

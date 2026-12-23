import { FormStep } from '@marketplace/core/forms/util';

/** What “Quick order” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Lines',
    schema: {
      fields: [
        {
          name: 'articleNumbersAmounts',
          label: 'Article numbers and amounts',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Delivery',
    schema: {
      fields: [
        { name: 'reference', label: 'Your reference', type: 'text' },
        { name: 'deliver', label: 'Deliver on', type: 'date' },
        {
          name: 'sendEverythingOnce',
          label: 'Send everything at once',
          type: 'yes-no',
        },
      ],
    },
  },
];

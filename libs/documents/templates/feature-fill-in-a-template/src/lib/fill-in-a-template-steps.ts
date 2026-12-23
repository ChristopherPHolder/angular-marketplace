import { FormStep } from '@marketplace/core/forms/util';

/** What “Fill in a template” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Which',
    schema: {
      fields: [
        { name: 'template', label: 'Template', type: 'text', required: true },
        {
          name: 'otherParty',
          label: 'Other party',
          type: 'text',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Details',
    schema: {
      fields: [
        { name: 'startDay', label: 'Start day', type: 'date' },
        {
          name: 'amount',
          label: 'Amount',
          type: 'number',
          min: 0,
          max: 10000000,
        },
        {
          name: 'anythingSpecial',
          label: 'Anything special',
          type: 'long-text',
        },
      ],
    },
  },
];

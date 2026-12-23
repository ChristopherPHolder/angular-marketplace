import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Amend before cut-off” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Order',
    schema: {
      fields: [
        {
          name: 'seasonOrderNumber',
          label: 'Season order number',
          type: 'text',
          required: true,
        },
        {
          name: 'changes',
          label: 'What changes',
          type: 'choice',
          required: true,
          options: toOptions([
            'More units',
            'Fewer units',
            'Other variants',
            'Other delivery date',
          ]),
        },
      ],
    },
  },
  {
    name: 'Details',
    schema: {
      fields: [
        {
          name: 'describeChange',
          label: 'Describe the change',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];

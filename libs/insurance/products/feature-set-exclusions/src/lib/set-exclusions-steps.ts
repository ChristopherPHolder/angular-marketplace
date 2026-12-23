import { FormStep } from '@marketplace/core/forms/util';

/** What “Set exclusions” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Set exclusions',
    schema: {
      fields: [
        {
          name: 'productName',
          label: 'Product name',
          type: 'text',
          required: true,
        },
        {
          name: 'notCovered',
          label: 'Not covered',
          type: 'long-text',
          required: true,
        },
        {
          name: 'appliesFrom',
          label: 'Applies from',
          type: 'date',
          required: true,
        },
      ],
    },
  },
];

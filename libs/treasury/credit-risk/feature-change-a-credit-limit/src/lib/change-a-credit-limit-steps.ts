import { FormStep } from '@marketplace/core/forms/util';

/** What “Change a credit limit” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Change a credit limit',
    schema: {
      fields: [
        {
          name: 'companyConcerned',
          label: 'Company concerned',
          type: 'text',
          required: true,
        },
        {
          name: 'newLimit',
          label: 'New limit',
          type: 'number',
          required: true,
          min: 0,
          max: 10000000,
        },
        {
          name: 'reasonChange',
          label: 'Reason for the change',
          type: 'long-text',
          required: true,
        },
      ],
    },
  },
];

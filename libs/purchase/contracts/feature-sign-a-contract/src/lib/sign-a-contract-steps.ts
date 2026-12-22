import { FormStep } from '@marketplace/core/forms/util';

/** What “Sign a contract” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Check',
    schema: {
      fields: [
        {
          name: 'iHaveRead',
          label: 'I have read the contract',
          type: 'yes-no',
          required: true,
        },
        {
          name: 'somethingThatShould',
          label: 'Something that should be added',
          type: 'long-text',
        },
      ],
    },
  },
  {
    name: 'Sign',
    schema: {
      fields: [
        {
          name: 'fullName',
          label: 'Your full name',
          type: 'text',
          required: true,
        },
        { name: 'place', label: 'Place', type: 'text', required: true },
        { name: 'day', label: 'Day', type: 'date', required: true },
      ],
    },
  },
];

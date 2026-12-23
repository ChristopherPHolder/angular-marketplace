import { FormStep } from '@marketplace/core/forms/util';

/** What “Sign” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Read',
    schema: {
      fields: [
        {
          name: 'iHaveRead',
          label: 'I have read all of it',
          type: 'yes-no',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Your signature',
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

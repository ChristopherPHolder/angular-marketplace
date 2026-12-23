import { FormStep } from '@marketplace/core/forms/util';

/** What “Sign a visitor out” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Sign a visitor out',
    schema: {
      fields: [
        {
          name: 'visitorName',
          label: 'Visitor name',
          type: 'text',
          required: true,
        },
        {
          name: 'passReturned',
          label: 'Pass returned',
          type: 'yes-no',
          required: true,
        },
        { name: 'left', label: 'Left at', type: 'time' },
      ],
    },
  },
];

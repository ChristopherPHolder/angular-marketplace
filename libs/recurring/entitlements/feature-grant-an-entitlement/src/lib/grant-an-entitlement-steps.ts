import { FormStep } from '@marketplace/core/forms/util';

/** What “Grant an entitlement” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Grant an entitlement',
    schema: {
      fields: [
        {
          name: 'personsEMail',
          label: 'Person’s e-mail',
          type: 'email',
          required: true,
        },
        {
          name: 'mayTheyUse',
          label: 'What may they use?',
          type: 'text',
          required: true,
        },
        { name: 'seats', label: 'Seats', type: 'number', min: 1, max: 10000 },
        { name: 'until', label: 'Until', type: 'date' },
      ],
    },
  },
];

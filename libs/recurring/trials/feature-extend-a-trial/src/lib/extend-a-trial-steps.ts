import { FormStep } from '@marketplace/core/forms/util';

/** What “Extend a trial” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Extend a trial',
    schema: {
      fields: [
        {
          name: 'personsEMail',
          label: 'Person’s e-mail',
          type: 'email',
          required: true,
        },
        {
          name: 'extraDays',
          label: 'Extra days',
          type: 'number',
          required: true,
          min: 1,
          max: 60,
        },
        { name: 'why', label: 'Why?', type: 'long-text' },
      ],
    },
  },
];

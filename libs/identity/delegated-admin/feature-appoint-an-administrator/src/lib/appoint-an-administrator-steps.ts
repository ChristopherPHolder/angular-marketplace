import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Appoint an administrator” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Who',
    schema: {
      fields: [
        { name: 'company', label: 'Company', type: 'text', required: true },
        {
          name: 'administratorEMail',
          label: 'Administrator e-mail',
          type: 'email',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Rights',
    schema: {
      fields: [
        {
          name: 'may',
          label: 'May',
          type: 'choices',
          required: true,
          options: toOptions([
            'Invite people',
            'Remove people',
            'Assign roles',
            'See activity',
          ]),
        },
      ],
    },
  },
];

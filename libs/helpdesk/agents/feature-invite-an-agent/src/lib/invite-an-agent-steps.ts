import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Invite an agent” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Invite an agent',
    schema: {
      fields: [
        {
          name: 'fullName',
          label: 'Full name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        {
          name: 'workAddress',
          label: 'Work address',
          type: 'email',
          required: true,
        },
        {
          name: 'firstQueue',
          label: 'First queue',
          type: 'choice',
          options: toOptions(['Orders', 'Payments', 'Accounts', 'General']),
        },
      ],
    },
  },
];

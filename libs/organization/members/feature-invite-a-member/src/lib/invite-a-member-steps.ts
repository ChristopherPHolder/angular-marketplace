import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Invite a member” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Invite a member',
    schema: {
      fields: [
        {
          name: 'eMail',
          label: 'E-mail',
          type: 'email',
          required: true,
          autocomplete: 'email',
        },
        {
          name: 'fullName',
          label: 'Full name',
          type: 'text',
          required: true,
          autocomplete: 'name',
        },
        {
          name: 'role',
          label: 'Role',
          type: 'choice',
          required: true,
          options: toOptions([
            'Requester',
            'Buyer',
            'Approver',
            'Finance',
            'Administrator',
          ]),
        },
        { name: 'unit', label: 'Unit', type: 'text' },
      ],
    },
  },
];

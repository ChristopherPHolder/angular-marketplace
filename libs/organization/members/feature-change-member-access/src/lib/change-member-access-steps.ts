import { FormStep, toOptions } from '@marketplace/core/forms/util';

/** What “Change member access” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Change member access',
    schema: {
      fields: [
        {
          name: 'memberEMail',
          label: 'Member e-mail',
          type: 'email',
          required: true,
        },
        {
          name: 'newRole',
          label: 'New role',
          type: 'choice',
          required: true,
          options: toOptions([
            'Requester',
            'Buyer',
            'Approver',
            'Finance',
            'Administrator',
            'No access',
          ]),
        },
        { name: 'reason', label: 'Reason', type: 'long-text' },
      ],
    },
  },
];

import { FormStep } from '@marketplace/core/forms/util';

/** What “Revoke in a review” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Revoke in a review',
    schema: {
      fields: [
        {
          name: 'accountEMail',
          label: 'Account e-mail',
          type: 'email',
          required: true,
        },
        {
          name: 'roleRemove',
          label: 'Role to remove',
          type: 'text',
          required: true,
        },
        { name: 'why', label: 'Why', type: 'long-text', required: true },
      ],
    },
  },
];

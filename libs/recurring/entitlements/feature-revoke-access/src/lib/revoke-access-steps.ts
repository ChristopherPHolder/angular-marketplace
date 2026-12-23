import { FormStep } from '@marketplace/core/forms/util';

/** What “Revoke access” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Revoke access',
    schema: {
      fields: [
        {
          name: 'personsEMail',
          label: 'Person’s e-mail',
          type: 'email',
          required: true,
        },
        {
          name: 'rightRemove',
          label: 'Right to remove',
          type: 'text',
          required: true,
        },
        { name: 'from', label: 'From', type: 'date' },
        { name: 'reason', label: 'Reason', type: 'long-text', required: true },
      ],
    },
  },
];

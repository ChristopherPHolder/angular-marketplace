import { FormStep } from '@marketplace/core/forms/util';

/** What “Assign a role in bulk” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Assign a role in bulk',
    schema: {
      fields: [
        { name: 'roleName', label: 'Role name', type: 'text', required: true },
        {
          name: 'eMailAddresses',
          label: 'E-mail addresses, one per line',
          type: 'long-text',
          required: true,
        },
        {
          name: 'replaceTheirOld',
          label: 'Replace their old roles',
          type: 'yes-no',
        },
      ],
    },
  },
];

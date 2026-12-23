import { FormStep } from '@marketplace/core/forms/util';

/** What “Assign a gap” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Assign a gap',
    schema: {
      fields: [
        { name: 'category', label: 'Category', type: 'text', required: true },
        {
          name: 'ownerEMail',
          label: 'Owner e-mail',
          type: 'email',
          required: true,
        },
        { name: 'reportBack', label: 'Report back on', type: 'date' },
      ],
    },
  },
];

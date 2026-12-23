import { FormStep } from '@marketplace/core/forms/util';

/** What “Assign account managers” asks, in the order it asks it. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Assignment',
    schema: {
      fields: [
        {
          name: 'sellerNumbers',
          label: 'Seller numbers',
          type: 'long-text',
          required: true,
        },
        {
          name: 'managerEMail',
          label: 'Manager e-mail',
          type: 'email',
          required: true,
        },
      ],
    },
  },
  {
    name: 'Handover',
    schema: {
      fields: [
        { name: 'starting', label: 'Starting', type: 'date', required: true },
        {
          name: 'notesHandover',
          label: 'Notes for the handover',
          type: 'long-text',
        },
      ],
    },
  },
];
